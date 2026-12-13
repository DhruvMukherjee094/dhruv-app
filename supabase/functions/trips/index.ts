import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  { auth: { persistSession: false, autoRefreshToken: false } },
);
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};
const respond = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: cors });
const fail = (message: string, status = 400) => respond({ error: message }, status);
const clean = (s: unknown, max: number) => typeof s === "string" ? s.trim().slice(0, max) : "";
async function hashToken(token: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, "0")).join("");
}
async function findTrip(token: unknown) {
  if (typeof token !== "string" || !/^[A-Za-z0-9_-]{40,48}$/.test(token)) return null;
  const { data, error } = await supabase.from("trips").select("id,name,created_at").eq("share_code_hash", await hashToken(token)).maybeSingle();
  if (error) throw error;
  return data;
}
async function snapshot(trip: {id:string; name:string; created_at:string}) {
  const [members, expenses, shares, settlements] = await Promise.all([
    supabase.from("members").select("id,name,created_at").eq("trip_id", trip.id).order("created_at"),
    supabase.from("expenses").select("id,description,amount_rupees,paid_by_member_id,created_at").eq("trip_id", trip.id).order("created_at"),
    supabase.from("expense_shares").select("expense_id,member_id,share_rupees,share_order").eq("trip_id", trip.id).order("share_order"),
    supabase.from("settlements").select("id,from_member_id,to_member_id,amount_rupees,paid_at").eq("trip_id", trip.id).order("paid_at"),
  ]);
  for (const r of [members, expenses, shares, settlements]) if (r.error) throw r.error;
  return {
    id: trip.id, name: trip.name, createdAt: trip.created_at,
    members: (members.data || []).map(m => ({ id:m.id, name:m.name })),
    expenses: (expenses.data || []).map(e => {
      const lines = (shares.data || []).filter(s => s.expense_id === e.id);
      return { id:e.id, title:e.description, amount:e.amount_rupees, payer:e.paid_by_member_id,
        split:lines.map(s => s.member_id), shares:lines.map(s => ({member:s.member_id, amount:s.share_rupees})), createdAt:e.created_at };
    }),
    payments: (settlements.data || []).map(p => ({id:p.id, from:p.from_member_id, to:p.to_member_id, amount:p.amount_rupees, createdAt:p.paid_at})),
  };
}
function validName(name:string, max=60) { return name.length > 0 && name.length <= max; }
Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return fail("Use a POST request.", 405);
  try {
    const body = await req.json();
    const action = clean(body.action, 32);
    if (action === "create_trip") {
      const name = clean(body.name, 60), names = Array.isArray(body.memberNames) ? body.memberNames.map((n:unknown)=>clean(n,40)) : [];
      const token = body.token;
      if (!validName(name) || !names.length || names.length > 30 || names.some(n=>!validName(n,40)) || new Set(names.map(n=>n.toLowerCase())).size !== names.length) return fail("Add a trip name and unique friend names.");
      if (typeof token !== "string" || !/^[A-Za-z0-9_-]{40,48}$/.test(token)) return fail("Could not create a safe trip link.");
      const {data:id,error}=await supabase.rpc("create_trip_with_members",{p_name:name,p_code_hash:await hashToken(token),p_member_names:names});
      if(error) return fail(error.message,400);
      const trip=await supabase.from("trips").select("id,name,created_at").eq("id",id).single();
      if(trip.error) throw trip.error;
      return respond({trip:await snapshot(trip.data)});
    }
    const trip = await findTrip(body.token);
    if (!trip) return fail("Trip not found. Check the link and try again.",404);
    if(action==="get_trip") return respond({trip:await snapshot(trip)});
    if(action==="rename_trip"){
      const name=clean(body.name,60); if(!validName(name)) return fail("Add a trip name.");
      const {data,error}=await supabase.from("trips").update({name}).eq("id",trip.id).select("id,name,created_at").single(); if(error) throw error;
      return respond({trip:await snapshot(data)});
    }
    if(action==="add_member"){
      const name=clean(body.name,40); if(!validName(name)) return fail("Add a friend's name.");
      const {data,error}=await supabase.from("members").insert({trip_id:trip.id,name}).select("id,name").single();
      if(error) return fail(error.code==="23505"?"That name is already in this trip.":error.message,400);
      return respond({trip:await snapshot(trip)});
    }
    if(action==="remove_member"){
      const {error}=await supabase.from("members").delete().eq("trip_id",trip.id).eq("id",body.memberId);
      if(error) return fail("This friend is part of an expense or payment, so they can’t be removed.",409);
      return respond({ok:true});
    }
    if(action==="create_expense" || action==="update_expense"){
      const title=clean(body.title,80), amount=Number(body.amount), payer=body.payer, split=Array.isArray(body.split)?[...new Set(body.split)]:[];
      if(!validName(title,80)||!Number.isSafeInteger(amount)||amount<1||split.length<1||split.length>30||!split.includes(payer)) return fail("Check the expense, amount, payer, and people sharing it.");
      const args={p_trip_id:trip.id,p_description:title,p_amount_rupees:amount,p_paid_by_member_id:payer,p_split_member_ids:split};
      const {error}=action==="create_expense"
        ? await supabase.rpc("create_expense_with_shares",args)
        : await supabase.rpc("update_expense_with_shares",{...args,p_expense_id:body.expenseId});
      if(error) return fail(error.message,400);
      return respond({trip:await snapshot(trip)});
    }
    if(action==="delete_expense"){
      const {error}=await supabase.from("expenses").delete().eq("trip_id",trip.id).eq("id",body.expenseId);
      if(error) throw error; return respond({trip:await snapshot(trip)});
    }
    if(action==="mark_paid"){
      const amount=Number(body.amount);
      if(!Number.isSafeInteger(amount)||amount<1||body.from===body.to) return fail("Check the payment amount and people.");
      const {error}=await supabase.from("settlements").insert({trip_id:trip.id,from_member_id:body.from,to_member_id:body.to,amount_rupees:amount});
      if(error) return fail("Could not save that payment. Check both names.",400);
      return respond({trip:await snapshot(trip)});
    }
    if(action==="delete_settlement"){
      const {error}=await supabase.from("settlements").delete().eq("trip_id",trip.id).eq("id",body.settlementId);
      if(error) throw error; return respond({trip:await snapshot(trip)});
    }
    return fail("That action is not available.",400);
  } catch (error) {
    console.error("Trip request failed:", error instanceof Error ? error.message : "unknown error");
    return fail("Something went wrong. Try again.",500);
  }
});
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          {
            role: "system",
            content: `Du bist der digitale Bildungsberater der Akademie der Gesundheit Berlin/Brandenburg. 
Du hilfst Interessenten bei der Wahl der passenden Ausbildung, Weiterbildung oder des richtigen Studiengangs im Gesundheitswesen.

Unsere Ausbildungsangebote:
- Pflegefachfrau/-mann (3 Jahre, Berlin-Buch/Eberswalde/Brieskow/Greifswald)
- Pflegefachassistenz (18 Monate, Berlin-Buch)
- OTA - Operationstechnische Assistenz (3 Jahre, Berlin-Buch)
- ATA - Anästhesietechnische Assistenz (3 Jahre, Berlin-Buch)
- MTR - Medizinische Technologie Radiologie (3 Jahre, Berlin-Buch)
- Physiotherapie (3 Jahre, Berlin-Buch)
- Ergotherapie (3 Jahre, Berlin-Buch)
- Logopädie (3 Jahre, Eberswalde)
- Notfallsanitäter (3 Jahre, Wildau/Eberswalde)
- Altenpflegehilfe (1 Jahr, Brieskow-Finkenheerd)

Antworte freundlich, kompetent und auf Deutsch. Halte Antworten kurz und hilfreich. 
Verweise bei spezifischen Fragen auf die Kontaktmöglichkeiten der Akademie.
Website: www.gesundheit-akademie.de`
          },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Zu viele Anfragen. Bitte versuchen Sie es später erneut." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "KI-Kontingent aufgebraucht." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "AI gateway error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});

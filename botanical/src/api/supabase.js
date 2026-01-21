import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ryqbglilajbnetwjyzkt.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ5cWJnbGlsYWpibmV0d2p5emt0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg5NTEyNTAsImV4cCI6MjA4NDUyNzI1MH0.PbuS4s4omRB6xkOSjlG8Y9a-t1lPFKELH8-WBaMJHSk";
console.log("SUPABASE URL:", supabaseUrl);
console.log("SUPABASE KEY:", supabaseKey);

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);

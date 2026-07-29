const supabaseUrl = "https://dxhsshdjzhaybkhwjyxt.supabase.co";
const supabaseKey = "sb_publishable_PdDS6rJWLd-s2ADxNiA-ew_XBvcM3so";

const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);

async function addPatient() {

const patient_name = document.getElementById("patient_name").value;
const phone = document.getElementById("phone").value;
const age = document.getElementById("age").value;
const gender = document.getElementById("gender").value;
const treatment_plan = document.getElementById("treatment_plan").value;

const { error } = await supabase.from("patients").insert([
{
patient_name,
phone,
age,
gender,
treatment_plan
}
]);

if(error){
alert("Error: " + error.message);
}else{
alert("Patient Added Successfully ✅");
}

}
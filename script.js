async function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("username", user)
    .eq("password", pass)
    .single();

  if (data) {
    window.location.href = "dashboard.html";
  } else {
    alert("Wrong Username or Password");
  }
}

function toggleForm() {
    const signup = document.getElementById('signup-form');
    const login = document.getElementById('login-form');
    if (signup.style.display === 'none') {
        signup.style.display = 'block'
        login.style.display = 'none'
    } else {
        signup.style.display = 'none';
        login.style.display = 'block';
    }
}
function register() {
    const user = document.getElementById("reg-user").value;
    const pass = document.getElementById("reg-pass").value;

    fetch("http://127.0.0.1:5000/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: user,
            password: pass
        })
    })
    .then(res => res.json())
    .then(data => alert(data.message));
}
function login() {
    const user = document.getElementById("log-user").value;
    const pass = document.getElementById("log-pass").value;

    fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username: user,
            password: pass
        })
    })
    .then(res => res.json())
    .then(data => {

        if(data.message === "Login ok"){
            localStorage.setItem("loggedUser", user);
            window.location.href = "dashboard.html";
        }else{
            alert(data.message);
        }

    });
}
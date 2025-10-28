let themeBtn = document.getElementById("themeBtn");
if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark");
        localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "")
    });
}

window.addEventListener("load", function () {
    let theme = localStorage.getItem("theme");
    if (theme == "dark") {
        document.body.classList.add("dark");
    };
});

let regform = document.getElementById("register");
if (regform) {
    regform.addEventListener('submit', async function (e) {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.target).entries());
        const res = await fetch('/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        const result = await res.json();
        console.log(result);
        let messageDiv = document.getElementById("messageDiv");
        messageDiv.textContent = result.message;
        if (res.ok) {
            messageDiv.style.color = 'green';
            // setTimeout(() => { window.location.href = '/login.html'; }, 2000);
        } else {
            messageDiv.style.color = 'red';
        }
    })
}

let logform = document.getElementById("login");
if (logform) {
    logform.addEventListener('submit', async function (e) {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.target).entries());
        const res = await fetch('/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
            credentials: 'include'
        });
        const result = await res.json();
        console.log(result);
        let messageDiv = document.getElementById("messageDiv");
        messageDiv.textContent = result.message;
        if (res.ok) {
            localStorage.setItem('loggedin', true);
            window.location.href = '/secret.html';
            // setTimeout(() => { window.location.href = '/login.html'; }, 2000);
        } else {
            messageDiv.style.color = 'red';
        }
    })
}

let logout = document.getElementById("logout");
if (logout) {
    logout.addEventListener('click', async function () {
        try {
            const response = await fetch('/logout', {
                method: 'POST',
                credentials: 'include',
            });
            if (response.ok) {
                window.location.href = '/';
            } else {
                alert('log out error');
            }
        } catch {
            alert('log out error');
        }
    }
    )
}



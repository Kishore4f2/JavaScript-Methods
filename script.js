fetch("http://localhost:3000/Trains/", {
    "method": "PATCH",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        "name": "Midnight Express"
    })
}).then(res => {
    if (res.ok) {
        console.log("Patched Successfully");
    } else {
        console.log("Failed to patch");
    }
}).catch(err => console.log(err));


fetch("http://localhost:3000/Trains/", { "method": "GET" }
).then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.log(err));


fetch("http://localhost:3000/Trains/1", { "method": "DELETE" })
    .then(res => {
        if (res.ok) {
            console.log("Deleted Successfully");
        } else {
            console.log("Failed to delete");
        }
    }).catch(err => console.log(err));



fetch("http://localhost:3000/Trains/2", {
    "method": "PUT",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(
        {
            "id": 2,
            "name": "Panda Express Updated"
        }
    )
}).then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.log(err));



fetch("http://localhost:3000/Trains", {
    "method": "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(
        {
            "id": 3,
            "name": "Suresh Express"
        }
    )
}).then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.log(err));



fetch("http://localhost:3000/Trains/")
    .then(res => res.json())
    .then(data => {
        for (var i = 0; i < data.length; i++) {
            var URL = `http://localhost:3000/Trains/${data[i].id}`;
            fetch(URL, { "method": "DELETE" })
                .then(res => {
                    if (res.ok) {
                        console.log("Deleted ID: " + i);
                    } else {
                        console.log("Failed to delete ID: " + i);
                    }
                }).catch(err => console.log(err));
        }
    }).catch(err => console.log(err));





let data = [
    {
        "id": "4",
        "name": "New Train"
    },
    {
        "id": "5",
        "name": "Express Train"
    }
]

for (var i = 0; i < data.length; i++) {
    let obj = data[i];
    fetch("http://localhost:3000/Trains", {
        "method": "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(obj)
    }).then(res => res.json()).then(data => console.log(data));
}

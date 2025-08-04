let user = {
    name: "John",
    age: 25,
    location: {
        city: "Ha Noi",
        country: "Vietnam"
    },
    contact: {
        email: "john@example.com",
        phone: "0123456789"
    },
    job: {
        title: "Developer",
        company: "Tech Corp",
    }
};

function displayUserInfo(user) {
    console.log(`${user.name} is ${user.age} years old, lives in ${user.location.city}, ${user.location.country}
working as ${user.job ? user.job.title : "unknown"} at ${user.job ? user.job.company : "unknown"}
can be contacted via ${user.contact ? user.contact.email : "unknown"} or  ${user.contact ? user.contact.phone : "unknown"}`);

}

displayUserInfo({ name: "Anna", age: 30, location: { city: "Da Nang", country: "Vietnam" } })

displayUserInfo(user);
let phoneBooks= [];

function addContact(phoneBooks) {
    let fullName = prompt("Nhập họ và tên của bạn:");
    let phoneNumber = prompt("Nhập số điện thoại của bạn:");
    let email = prompt("Nhập email của bạn:");
    let contact = {
        fullName: fullName,
        phoneNumber: phoneNumber,
        email: email
    };
    phoneBooks.push(contact);
}

function displayContacts(phoneBook) {
    phoneBook.forEach(contact => {
        console.log(`Name: ${contact.fullName}, Phone: ${contact.phoneNumber}, Email: ${contact.email}`);
    });
};

let numberOfContacts = +prompt("Số lượng liên hệ bạn muốn thêm:");

for (let i = 0; i < numberOfContacts; i++) {
    addContact(phoneBooks);
}

displayContacts(phoneBooks);
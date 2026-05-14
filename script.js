document.addEventListener("DOMContentLoaded",() =>{ const employees=[
    {id: 1, name: "Alice Johnson", role: "HR Manager"},
    {id: 2, name: "Bob Smith", role: "Software Engineer"},
    {id: 3, name: "Carol Lee", role: "Marketing Specialist"}
];
let nextId= 4;
const employeeList= document.getElementById("employee-list");
const form = document.getElementById("employee-form");
const nameInput= document.getElementById("emp-name");
const roleInput= DocumentFragment.getElementById("emp-role");

async function fetchEmployees(){
    const res= await fetch(API_URL);
    const employees= await res.json();
    renderEmployees(employees);
}

function renderEmployees(){
employeeList.innerHTML="";
employees.forEach(emp => {
    const div= document.createElement("div");
    div.className="employee-item";
    div.innerHTML='<strong>${emp.name}</strong>-${emp.role} <button onclick="editEmployee(${emp.id})">Edit</button> <button onclick="deleteEmloyee(${emp.id})">Delete</Button>';
    employeeList.appendChild(div);
});
}
form.addEventListener("submit", async (e)=>{
    e. preventDefault();
    const name=nameInput.value.trim();
    const role=roleInput.value.trim();
    if (name && role) {
       await fetch(API_URL,{
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({name,role})
       });
             fetchEmployees(); 
            form.reset();
    }
});

//expose functions globally for lining buttons
window.deleteEmployee= async function(id){
    await fetch('${API_URL}/${id}', {method: "DELETE"});
    fetchEmployees();
};

window.editEmployee= async function(id, currentName, currentRole){
    const newName= prompt("Edit name:", currentName);
    const newRole= prompt("Edit role:", currentRole);
    if (newName && newRole){
        await fetch('${API_URL}/${id}', {
            method: "PUT",
            headers: {"Content-type": "application/json"},
            body:JSON.stringify({name:newName, role:newRole})
        });
        fetchEmployees();
    };
};
fetchEmployees();
});

employees.forEach(emp =>{
    const div= document.createElement("div");
    div.textContent='${emp.name}-${emp.role}';
    employeeList.appendChild(div);
});
const form= document.getElementById("contact-form");
form.addEventListener("submit", (e) =>{
    e.preventDefault();
    alert("Message sent to HR!");
    form.reset();
});

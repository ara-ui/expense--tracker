const form = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");

let expenses =
JSON.parse(localStorage.getItem("expenses")) || [];

displayExpenses();

form.addEventListener("submit", function(e){

    e.preventDefault();

    const amount =
    document.getElementById("amount").value;

    const description =
    document.getElementById("description").value;

    const category =
    document.getElementById("category").value;

    const expense = {
        id: Date.now(),
        amount,
        description,
        category
    };

    expenses.push(expense);

    saveExpenses();

    displayExpenses();

    form.reset();
});

function saveExpenses(){

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );
}

function displayExpenses(){

    expenseList.innerHTML = "";

    expenses.forEach(expense=>{

        const li =
        document.createElement("li");

        li.className =
        "list-group-item";

        li.innerHTML = `
        <div>
            ${expense.amount} - ${expense.description} - ${expense.category}
        </div>

        <div>
            <button
                class="btn btn-warning btn-sm me-2"
                onclick="editExpense(${expense.id})">
                Edit
            </button>

            <button
                class="btn btn-danger btn-sm"
                onclick="deleteExpense(${expense.id})">
                Delete
            </button>
        </div>
        `;

        expenseList.appendChild(li);

    });
}

function deleteExpense(id){

    expenses =
    expenses.filter(
        expense => expense.id !== id
    );

    saveExpenses();

    displayExpenses();
}

function editExpense(id){

    const expense =
    expenses.find(
        expense => expense.id === id
    );

    document.getElementById("amount").value =
    expense.amount;

    document.getElementById("description").value =
    expense.description;

    document.getElementById("category").value =
    expense.category;

    expenses =
    expenses.filter(
        expense => expense.id !== id
    );

    saveExpenses();

    displayExpenses();
}
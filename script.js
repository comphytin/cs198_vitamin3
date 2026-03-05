/**
 * Question 1
 */
const question1 = () => {
  const sidebarButton = document.getElementById("sidebar-button");
  const sidebar = document.getElementById("sidebar");

  // Listen for a "click" event on the sidebar's button.
  //
  // Browsers emit lots of different kinds of events, for
  // a full list see the following link:
  //   https://www.javatpoint.com/javascript-events
  //
  // addEventListener will then call the function we provide
  // whenever the button is clicked.
  sidebarButton.addEventListener("click", () => {

    if (sidebar.classList.contains("opened")) {
      // Close the sidebar
      /** YOUR CODE HERE */
      sidebar.classList.remove("opened");
      sidebarButton.textContent = "›";
    } else {
      // Open the sidebar
      /** YOUR CODE HERE */
      sidebar.classList.toggle("opened");
      sidebarButton.textContent = "‹";
    }
  });
};

/**
 * Question 2
 */
const question2 = () => {
  const taskName = document.getElementById("task-name");
  const addTodoButton = document.getElementById("add-todo");
  /** YOUR CODE HERE */
  addTodoButton.addEventListener("click", () => {
    if (taskName.length > 0) {
      const todoListUl = document.getElementById("todo-list");
      const todoListLi = document.createElement("li");
      todoListUl.append(todoListLi);
      todoListLi.append(taskName.value);
      taskName.value = "";
    }
  })

};

/**
 * Question 3
 */
const question3 = () => {
  const firstNameInput = document.getElementById("first-name");
  const lastNameInput = document.getElementById("last-name");
  const message = document.getElementById("message");

  // using this function is reccomended but not necessary
  const updateMessage = () => {
    /** YOUR CODE HERE */
    firstNameInput.addEventListener("input", () => {
      message.textContent = "Hello " + firstNameInput.value + " " + lastNameInput.value + "!";
    })

    lastNameInput.addEventListener("input", () => {
      message.textContent = "Hello " + firstNameInput.value + " " + lastNameInput.value + "!";
    })
  };

  /** YOUR CODE HERE */
  updateMessage();

};

/**
 * We need to wait for the HTML file to fully load before running
 * our JavaScript, otherwise it won't be able to operate on the HTML
 * since it hasn't loaded.
 */
document.addEventListener("DOMContentLoaded", (event) => {
  // We wrap each question in a try-catch so that way even if
  // your code for one question errors, the other ones
  // will work.
  try {
    question1();
  } catch (e) {
    console.error(e);
  }

  try {
    question2();
  } catch (e) {
    console.error(e);
  }

  try {
    question3();
  } catch (e) {
    console.error(e);
  }
});

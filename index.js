import { addTodoActionCreator, removeTodoActionCreator } from "./actionCreator.js";
import store from "./store.js";
console.log(store.getState());
store.dispatch(addTodoActionCreator('Buy Milk'));
store.dispatch(addTodoActionCreator('Buy Pizza'));
store.dispatch(addTodoActionCreator('Buy Cheese'));
store.dispatch(removeTodoActionCreator(store.getState().todosState.todos[0].id));

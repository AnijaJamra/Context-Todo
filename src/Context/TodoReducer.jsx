const TodoReducer = (state, action) => {

    switch (action.type) {

        case "ADD_TODO":
            return {
                ...state,
                allTodos: [action.payload, ...state.allTodos]
            }

        case "REMOVE_TODO" :
            return {
                ...state,
                allTodos : state.allTodos.filter(item => item.id !== action.payload)
            }

        case "EDIT_TODO" :
            return {
                ...state,
                edit: { todo: action.payload, isEdit: true}

            }    
        case "UPDATE_TODO" :
            return {
                ...state,
                allTodos: state.allTodos.map(item => item.id === action.payload.id ? action.payload:item),
                edit: {todo: {}, isEdit: false}
            }


        default:
            return state
    }

}
export default TodoReducer
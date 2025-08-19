type HelloProps = {
    name: string;
    age: number;
}

function Hello ({name, age}: HelloProps){

    return(

        <>
        <h1>Hello, {name}</h1>
        <h2>Your age is {age}</h2>
        </>
    
    )
}

export default Hello;
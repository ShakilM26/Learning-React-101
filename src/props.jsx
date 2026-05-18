function Greet(props){
    return <h2>Hey, {props.name}</h2>
}

function Parent() {
    return (
        <div>
            <Greet name="Bruce Wayne" />
            <Greet name="Damien Wayne" />
        </div>
    )
}

export default Parent;

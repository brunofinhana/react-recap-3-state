export default function ContactButton() {
    function handleClick() {
        alert("Thanks for your interest! :D");
    }

    return <button onClick={handleClick}>Contact me!</button>;
}
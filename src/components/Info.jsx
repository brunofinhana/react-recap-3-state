export default function Info({ name, occupation, skills, showDetails }) {
    return(
        <div className="info">
            <h2>{name}</h2>
            {showDetails && (
                <>
                    <p>{occupation}</p>
                    <ul>
                        {skills.map(skill => (
                            <li key={skill}>{skill}</li>
                        ))}
                    </ul>
                </>
            )}
        </div>
    );
}
function drawList() {
    let html = "";
    for (let i = 0; i < exercises.length; i++) {
        const e = exercises[i];
        html += `
            <li>
                <strong>${e.date}</strong> — ${e.name}: ${e.sets} sett x ${e.reps} reps @ ${e.weight} kg
                <button onclick="startEdit(${i})">Rediger</button>
                <button onclick="deleteExercise(${i})">Slett</button>
            </li>
        `;
    }
    return html;
}

function drawForm() {
    let date = "";
    let name = "";
    let sets = "";
    let reps = "";
    let weight = "";
    let buttonText = "Legg til";
    let cancelButton = "";

    if (editIndex >= 0) {
        const e = exercises[editIndex];
        date = e.date;
        name = e.name;
        sets = e.sets;
        reps = e.reps;
        weight = e.weight;
        buttonText = "Lagre";
        cancelButton = '<button onclick="cancelEdit()">Avbryt</button>';
    }

    return `
        <input id="date" type="date" value="${date}"/>
        <input id="exerciseName" type="text" placeholder="Øvelse" value="${name}"/>
        <input id="sets" type="number" placeholder="Sett" value="${sets}"/>
        <input id="reps" type="number" placeholder="Reps" value="${reps}"/>
        <input id="weight" type="number" placeholder="Kg" value="${weight}"/>
        <button onclick="saveExercise()">${buttonText}</button>
        ${cancelButton}
    `;
}

function updateView() {
    document.getElementById('app').innerHTML = `
        <h1>Treningstracker</h1>
        ${drawForm()}
        <ul>${drawList()}</ul>
    `;
}
function save() {
    localStorage.setItem("exercises", JSON.stringify(exercises));
}

function saveExercise() {
    const date = document.getElementById('date').value;
    const name = document.getElementById('exerciseName').value;
    const sets = document.getElementById('sets').value;
    const reps = document.getElementById('reps').value;
    const weight = document.getElementById('weight').value;

    if (date === '' || name === '' || sets === '' || reps === '' || weight === '') return;

    const exercise = {
        date: date,
        name: name,
        sets: sets,
        reps: reps,
        weight: weight
    };

    if (editIndex >= 0) {
        exercises[editIndex] = exercise;
        editIndex = -1;
    } else {
        exercises.push(exercise);
    }

    save();
    updateView();
}

function startEdit(index) {
    editIndex = index;
    updateView();
}

function cancelEdit() {
    editIndex = -1;
    updateView();
}

function deleteExercise(index) {
    exercises.splice(index, 1);
    save();
    updateView();
}

updateView();
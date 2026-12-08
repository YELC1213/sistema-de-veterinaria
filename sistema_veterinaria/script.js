document.addEventListener("DOMContentLoaded", () => {
    if (!localStorage.getItem('pets')) {
        localStorage.setItem('pets', JSON.stringify([
            { id: 1, name: "Max", owner: "Juan Pérez", breed: "Canino - Pastor Alemán" },
            { id: 2, name: "Luna", owner: "Ana Morales", breed: "Felino - Persa" }
        ]));
    }

    if (!localStorage.getItem('appointments')) {
        localStorage.setItem('appointments', JSON.stringify([
            { time: "10:00", pet: "Max", owner: "Juan Pérez", service: "Vacunación" },
            { time: "12:30", pet: "Luna", owner: "Ana Morales", service: "Consulta General" }
        ]));
    }

    loadAppointments();
    loadPetSelectOptions();
});

function switchScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');

    if (screenId === 'screen-menu') {
        loadAppointments();
    }
    if (screenId === 'screen-appointment') {
        loadPetSelectOptions();
    }
}

function handleLogin(event) {
    event.preventDefault();
    const user = document.getElementById('loginUser').value;
    document.getElementById('userNameDisplay').textContent = user;
    document.getElementById('loginForm').reset();
    switchScreen('screen-menu');
}

function logout() {
    switchScreen('screen-login');
}

function handleRegisterPet(event) {
    event.preventDefault();
    
    const ownerName = document.getElementById('ownerName').value;
    const ownerPhone = document.getElementById('ownerPhone').value;
    const petName = document.getElementById('petName').value;
    const petBreed = document.getElementById('petBreed').value;

    const newPet = {
        id: Date.now(),
        name: petName,
        owner: ownerName,
        phone: ownerPhone,
        breed: petBreed
    };

    let pets = JSON.parse(localStorage.getItem('pets')) || [];
    pets.push(newPet);
    localStorage.setItem('pets', JSON.stringify(pets));

    alert(`¡Paciente "${petName}" registrado con éxito!`);
    document.getElementById('petForm').reset();
    switchScreen('screen-menu');
}

function loadPetSelectOptions() {
    const select = document.getElementById('selectPet');
    select.innerHTML = '<option value="">-- Seleccione un paciente --</option>';
    
    let pets = JSON.parse(localStorage.getItem('pets')) || [];
    pets.forEach(pet => {
        let option = document.createElement('option');
        option.value = pet.name;
        option.textContent = `${pet.name} (Dueño: ${pet.owner})`;
        select.appendChild(option);
    });
}

function handleRegisterAppointment(event) {
    event.preventDefault();

    const petName = document.getElementById('selectPet').value;
    const date = document.getElementById('apptDate').value;
    const time = document.getElementById('apptTime').value;
    const service = document.getElementById('apptService').value;

    let pets = JSON.parse(localStorage.getItem('pets')) || [];
    let selectedPet = pets.find(p => p.name === petName);
    let ownerName = selectedPet ? selectedPet.owner : "General";

    const newAppointment = {
        date: date,
        time: time,
        pet: petName,
        owner: ownerName,
        service: service
    };

    let appointments = JSON.parse(localStorage.getItem('appointments')) || [];
    appointments.push(newAppointment);
    localStorage.setItem('appointments', JSON.stringify(appointments));

    alert("¡Cita agendada correctamente!");
    document.getElementById('appointmentForm').reset();
    switchScreen('screen-menu');
}

function loadAppointments() {
    const tbody = document.getElementById('appointmentsList');
    const badge = document.getElementById('appointmentCount');
    tbody.innerHTML = '';

    let appointments = JSON.parse(localStorage.getItem('appointments')) || [];
    badge.textContent = appointments.length;

    if (appointments.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: #64748b;">No hay citas registradas.</td></tr>`;
        return;
    }

    appointments.forEach(appt => {
        let tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${appt.time}</td>
            <td><strong>${appt.pet}</strong></td>
            <td>${appt.owner}</td>
            <td><span style="background: #e0f2fe; color: #0369a1; padding: 2px 6px; border-radius: 4px; font-size: 10px;">${appt.service}</span></td>
        `;
        tbody.appendChild(tr);
    });
}
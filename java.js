const form1 = document.getElementById('form1');

form1.onsubmit = function(event) {
    event.preventDefault();
    
    const datos = {
        firstName: document.getElementById('Name').value,
        lastName: document.getElementById('lname').value,
        phone: document.getElementById('Phone').value,
        email: document.getElementById('Email').value,
        password: document.getElementById('Password').value,
        repeatPassword: document.getElementById('Repeat-the-password').value
    };
    
    console.log('FORMULARIO DE REGISTRO');
    console.log('Nombre:', datos.firstName, datos.lastName);
    console.log('Teléfono:', datos.phone);
    console.log('Email:', datos.email);
    console.log('Contraseña:', '*'.repeat(datos.password.length));
    console.log('Contraseña repetida:', '*'.repeat(datos.repeatPassword.length));
    
    if (datos.password !== datos.repeatPassword) {
        console.log('ERROR: Contraseñas no coinciden');
    } else {
        console.log('Contraseñas coinciden');
    }
    
    return false;
};
const API = 'http://localhost:5000/api';
let currentTab = 'vehiculos';
let allVehiculos = [];
let allClientes = [];
let allContratos = [];
let allMantenimientos = [];

// ===== LOAD DATA =====
async function loadVehiculos() {
  try {
    const res = await fetch(`${API}/vehiculos`);
    allVehiculos = await res.json();
    renderVehiculos(allVehiculos);
  } catch (e) { console.error(e); alert('Error: ' + e.message); }
}

async function loadClientes() {
  try {
    const res = await fetch(`${API}/clientes`);
    allClientes = await res.json();
    renderClientes(allClientes);
  } catch (e) { console.error(e); alert('Error: ' + e.message); }
}

async function loadContratos() {
  try {
    const res = await fetch(`${API}/contratos`);
    allContratos = await res.json();
    renderContratos(allContratos);
  } catch (e) { console.error(e); alert('Error: ' + e.message); }
}

async function loadMantenimientos() {
  try {
    const res = await fetch(`${API}/mantenimientos`);
    allMantenimientos = await res.json();
    renderMantenimientos(allMantenimientos);
  } catch (e) { console.error(e); alert('Error: ' + e.message); }
}

// ===== RENDER DATA =====
function renderVehiculos(vehiculos) {
  let html = '<h2>🚗 Vehicles</h2><table border="1" cellpadding="10" style="width:100%;border-collapse:collapse"><tr style="background:#f0f0f0"><th>Plate</th><th>Brand</th><th>Model</th><th>Year</th><th>Status</th><th>Price/Day</th><th>Action</th></tr>';
  if (vehiculos.length === 0) html += '<tr><td colspan="7">No vehicles</td></tr>';
  else vehiculos.forEach(v => {
    const estado = v.estado === 0 ? '✅ Available' : '❌ Unavailable';
    html += `<tr><td>${v.placa}</td><td>${v.marca}</td><td>${v.modelo}</td><td>${v.anio}</td><td>${estado}</td><td>$${v.precioBase}</td><td><button onclick="detallesVehiculo('${v.id}')" style="padding:5px 10px;background:#007bff;color:white;border:none;cursor:pointer;">View</button></td></tr>`;
  });
  html += '</table>';
  document.getElementById('content').innerHTML = html;
}

function renderClientes(clientes) {
  let html = '<h2>👥 Customers</h2><table border="1" cellpadding="10" style="width:100%;border-collapse:collapse"><tr style="background:#f0f0f0"><th>Name</th><th>Document</th><th>Email</th><th>Phone</th><th>Action</th></tr>';
  if (clientes.length === 0) html += '<tr><td colspan="5">No customers</td></tr>';
  else clientes.forEach(c => html += `<tr><td>${c.nombreCompleto}</td><td>${c.documentoIdentidad}</td><td>${c.email}</td><td>${c.telefono}</td><td><button onclick="editarCliente('${c.id}')" style="padding:5px 10px;background:#007bff;color:white;border:none;cursor:pointer;">Edit</button></td></tr>`);
  html += '</table>';
  document.getElementById('content').innerHTML = html;
}

function renderContratos(contratos) {
  let html = '<h2>📝 Rentals</h2><table border="1" cellpadding="10" style="width:100%;border-collapse:collapse"><tr style="background:#f0f0f0"><th>Vehicle</th><th>Customer</th><th>Start</th><th>End</th><th>Price/Day</th><th>Status</th><th>Action</th></tr>';
  if (contratos.length === 0) html += '<tr><td colspan="7">No rentals</td></tr>';
  else contratos.forEach(c => {
    const inicio = new Date(c.fechaInicio).toLocaleDateString();
    const fin = new Date(c.fechaFin).toLocaleDateString();
    const estado = c.estado === 0 ? '🔵 Active' : '✅ Finished';
    html += `<tr><td>${c.vehiculoPlaca || '-'}</td><td>${c.clienteNombre || '-'}</td><td>${inicio}</td><td>${fin}</td><td>$${c.precioPorDia}</td><td>${estado}</td><td><button onclick="editarContrato('${c.id}')" style="padding:5px 10px;background:#007bff;color:white;border:none;cursor:pointer;">Edit</button></td></tr>`;
  });
  html += '</table>';
  document.getElementById('content').innerHTML = html;
}

function renderMantenimientos(mantenimientos) {
  let html = '<h2>🔧 Maintenance</h2><table border="1" cellpadding="10" style="width:100%;border-collapse:collapse"><tr style="background:#f0f0f0"><th>Vehicle</th><th>Date</th><th>Type</th><th>Workshop</th><th>Status</th><th>Action</th></tr>';
  if (mantenimientos.length === 0) html += '<tr><td colspan="6">No maintenance records</td></tr>';
  else mantenimientos.forEach(m => {
    const fecha = new Date(m.fechaProgramada).toLocaleDateString();
    const estado = m.estado === 0 ? '📅 Scheduled' : m.estado === 1 ? '⏳ In Progress' : '✅ Completed';
    const tipoText = m.tipo === 0 ? 'Preventive' : m.tipo === 1 ? 'Corrective' : 'Inspection';
    html += `<tr><td>${m.vehiculoPlaca || '-'}</td><td>${fecha}</td><td>${tipoText}</td><td>${m.taller}</td><td>${estado}</td><td><button onclick="editarMantenimiento('${m.id}')" style="padding:5px 10px;background:#007bff;color:white;border:none;cursor:pointer;">Edit</button></td></tr>`;
  });
  html += '</table>';
  document.getElementById('content').innerHTML = html;
}

// ===== DETALLES Y FORMULARIOS =====
function detallesVehiculo(id) {
  const v = allVehiculos.find(x => x.id === id);
  if (!v) return;
  const estado = v.estado === 0 ? '✅ Available' : '❌ Unavailable';
  let html = `<div style="background:#f9f9f9;padding:20px;border-radius:8px;max-width:500px;margin:20px auto;">
    <h3>${v.marca} ${v.modelo}</h3>
    <p><strong>Plate:</strong> ${v.placa}</p><p><strong>Year:</strong> ${v.anio}</p><p><strong>Price/Day:</strong> $${v.precioBase}</p>
    <p><strong>Status:</strong> ${estado}</p>
    <button onclick="currentTab='vehiculos'; loadVehiculos()" style="padding:10px 20px;background:#6c757d;color:white;border:none;cursor:pointer;">Back</button>
    <button onclick="editarVehiculo('${id}')" style="padding:10px 20px;background:#007bff;color:white;border:none;cursor:pointer;margin-left:10px;">Edit</button>
    ${v.estado === 0 ? `<button onclick="showAlquilarForm('${id}')" style="padding:10px 20px;background:#28a745;color:white;border:none;cursor:pointer;margin-left:10px;">Rent</button>` : ''}
  </div>`;
  document.getElementById('content').innerHTML = html;
}

function showAlquilarForm(vehiculoId) {
  const v = allVehiculos.find(x => x.id === vehiculoId);
  if (!v) return;
  let clientesOpts = '<option value="">-- Select Customer --</option>';
  allClientes.forEach(c => clientesOpts += `<option value="${c.id}">${c.nombreCompleto}</option>`);
  
  let html = `<div style="background:#f9f9f9;padding:20px;border-radius:8px;max-width:500px;margin:20px auto;">
    <h3>Rent: ${v.marca} ${v.modelo}</h3>
    <select id="clienteId" style="width:100%;padding:8px;margin:10px 0;"><${clientesOpts}</select>
    <input type="date" id="fechaInicio" style="width:100%;padding:8px;margin:10px 0;">
    <input type="date" id="fechaFin" style="width:100%;padding:8px;margin:10px 0;">
    <button onclick="crearAlquiler('${vehiculoId}')" style="width:100%;padding:10px;background:#28a745;color:white;border:none;cursor:pointer;">Confirm Rental</button>
    <button onclick="detallesVehiculo('${vehiculoId}')" style="width:100%;padding:10px;background:#6c757d;color:white;border:none;cursor:pointer;margin-top:10px;">Cancel</button>
  </div>`;
  document.getElementById('content').innerHTML = html;
}

function showCrearVehiculo() {
  let html = `<div style="background:#f9f9f9;padding:20px;border-radius:8px;max-width:500px;margin:20px auto;">
    <h3>Create Vehicle</h3>
    <input type="text" id="vehiculoPlaca" placeholder="Plate" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <input type="text" id="vehiculoMarca" placeholder="Brand" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <input type="text" id="vehiculoModelo" placeholder="Model" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <input type="number" id="vehiculoAnio" placeholder="Year" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <input type="number" id="vehiculoPrecio" placeholder="Price/Day" step="0.01" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <button onclick="guardarVehiculo()" style="width:100%;padding:10px;background:#007bff;color:white;border:none;cursor:pointer;">Create</button>
    <button onclick="currentTab='vehiculos'; loadVehiculos()" style="width:100%;padding:10px;background:#6c757d;color:white;border:none;cursor:pointer;margin-top:10px;">Cancel</button>
  </div>`;
  document.getElementById('content').innerHTML = html;
}

function showCrearCliente() {
  let html = `<div style="background:#f9f9f9;padding:20px;border-radius:8px;max-width:500px;margin:20px auto;">
    <h3>Create Customer</h3>
    <input type="text" id="clienteNombre" placeholder="Full Name" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <input type="text" id="clienteDocumento" placeholder="Document" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <input type="email" id="clienteEmail" placeholder="Email" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <input type="tel" id="clienteTelefono" placeholder="Phone" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <button onclick="guardarCliente()" style="width:100%;padding:10px;background:#007bff;color:white;border:none;cursor:pointer;">Create</button>
    <button onclick="currentTab='clientes'; loadClientes()" style="width:100%;padding:10px;background:#6c757d;color:white;border:none;cursor:pointer;margin-top:10px;">Cancel</button>
  </div>`;
  document.getElementById('content').innerHTML = html;
}

function showCrearMantenimiento() {
  let vehiculosOpts = '<option value="">-- Select Vehicle --</option>';
  allVehiculos.forEach(v => vehiculosOpts += `<option value="${v.id}">${v.placa} - ${v.marca} ${v.modelo}</option>`);
  
  let html = `<div style="background:#f9f9f9;padding:20px;border-radius:8px;max-width:500px;margin:20px auto;">
    <h3>Schedule Maintenance</h3>
    <label>Vehicle:</label>
    <select id="mantenimientoVehiculo" style="width:100%;padding:8px;margin:10px 0;">${vehiculosOpts}</select>
    <label>Date:</label>
    <input type="date" id="mantenimientoFecha" style="width:100%;padding:8px;margin:10px 0;">
    <label>Type:</label>
    <select id="mantenimientoTipo" style="width:100%;padding:8px;margin:10px 0;">
      <option value="">-- Select Type --</option>
      <option value="0">Preventive</option>
      <option value="1">Corrective</option>
      <option value="2">Inspection</option>
    </select>
    <label>Workshop:</label>
    <input type="text" id="mantenimientoTaller" placeholder="Workshop Name" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <label>Notes (optional):</label>
    <textarea id="mantenimientoNotas" placeholder="Notes..." style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;height:80px;"></textarea>
    <button onclick="guardarMantenimiento()" style="width:100%;padding:10px;background:#007bff;color:white;border:none;cursor:pointer;">Create</button>
    <button onclick="currentTab='mantenimientos'; loadMantenimientos()" style="width:100%;padding:10px;background:#6c757d;color:white;border:none;cursor:pointer;margin-top:10px;">Cancel</button>
  </div>`;
  document.getElementById('content').innerHTML = html;
}

function editarCliente(clienteId) {
  const c = allClientes.find(x => x.id === clienteId);
  if (!c) return;
  
  let html = `<div style="background:#f9f9f9;padding:20px;border-radius:8px;max-width:500px;margin:20px auto;">
    <h3>Edit Customer: ${c.nombreCompleto}</h3>
    <label>Full Name:</label>
    <input type="text" id="editClienteNombre" value="${c.nombreCompleto}" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <label>Document:</label>
    <input type="text" id="editClienteDocumento" value="${c.documentoIdentidad}" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <label>Email:</label>
    <input type="email" id="editClienteEmail" value="${c.email}" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <label>Phone:</label>
    <input type="tel" id="editClienteTelefono" value="${c.telefono}" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <button onclick="guardarEdicionCliente('${clienteId}')" style="width:100%;padding:10px;background:#007bff;color:white;border:none;cursor:pointer;">Save</button>
    <button onclick="eliminarCliente('${clienteId}')" style="width:100%;padding:10px;background:#dc3545;color:white;border:none;cursor:pointer;margin-top:10px;">Delete</button>
    <button onclick="currentTab='clientes'; loadClientes()" style="width:100%;padding:10px;background:#6c757d;color:white;border:none;cursor:pointer;margin-top:10px;">Cancel</button>
  </div>`;
  document.getElementById('content').innerHTML = html;
}

function editarVehiculo(vehiculoId) {
  const v = allVehiculos.find(x => x.id === vehiculoId);
  if (!v) return;
  
  let html = `<div style="background:#f9f9f9;padding:20px;border-radius:8px;max-width:500px;margin:20px auto;">
    <h3>Edit Vehicle: ${v.placa}</h3>
    <label>Plate:</label>
    <input type="text" id="editVehiculoPlaca" value="${v.placa}" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <label>Brand:</label>
    <input type="text" id="editVehiculoMarca" value="${v.marca}" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <label>Model:</label>
    <input type="text" id="editVehiculoModelo" value="${v.modelo}" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <label>Year:</label>
    <input type="number" id="editVehiculoAnio" value="${v.anio}" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <label>Price/Day:</label>
    <input type="number" id="editVehiculoPrecio" value="${v.precioBase}" step="0.01" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <button onclick="guardarEdicionVehiculo('${vehiculoId}')" style="width:100%;padding:10px;background:#007bff;color:white;border:none;cursor:pointer;">Save</button>
    <button onclick="eliminarVehiculo('${vehiculoId}')" style="width:100%;padding:10px;background:#dc3545;color:white;border:none;cursor:pointer;margin-top:10px;">Delete</button>
    <button onclick="currentTab='vehiculos'; loadVehiculos()" style="width:100%;padding:10px;background:#6c757d;color:white;border:none;cursor:pointer;margin-top:10px;">Cancel</button>
  </div>`;
  document.getElementById('content').innerHTML = html;
}

function editarContrato(contratoId) {
  const c = allContratos.find(x => x.id === contratoId);
  if (!c) return;
  
  const inicio = c.fechaInicio.split('T')[0];
  const fin = c.fechaFin.split('T')[0];
  const estadoText = c.estado === 0 ? '🔵 Active' : '✅ Finished';
  
  let clientesOpts = '<option value="">-- Select Customer --</option>';
  allClientes.forEach(cl => clientesOpts += `<option value="${cl.id}" ${cl.id === c.clienteId ? 'selected' : ''}>${cl.nombreCompleto}</option>`);
  
  let html = `<div style="background:#f9f9f9;padding:20px;border-radius:8px;max-width:600px;margin:20px auto;">
    <h3>Edit Rental: ${c.vehiculoPlaca}</h3>
    <p><strong>Customer:</strong> ${c.clienteNombre}</p>
    <label>Select Customer:</label>
    <select id="editClienteId" style="width:100%;padding:8px;margin:10px 0;">${clientesOpts}</select>
    <label>Start Date:</label>
    <input type="date" id="editFechaInicio" value="${inicio}" style="width:100%;padding:8px;margin:10px 0;">
    <label>End Date:</label>
    <input type="date" id="editFechaFin" value="${fin}" style="width:100%;padding:8px;margin:10px 0;">
    <label>Price/Day:</label>
    <input type="number" id="editPrecio" value="${c.precioPorDia}" step="0.01" style="width:100%;padding:8px;margin:10px 0;">
    <label>Status: ${estadoText}</label>
    <button onclick="cambiarEstadoContrato('${contratoId}', ${c.estado === 0 ? 1 : 0})" style="width:100%;padding:10px;background:${c.estado === 0 ? '#28a745' : '#6c757d'};color:white;border:none;cursor:pointer;margin:10px 0;">${c.estado === 0 ? 'Mark as Finished' : 'Mark as Active'}</button>
    <button onclick="guardarEdicionContrato('${contratoId}')" style="width:100%;padding:10px;background:#007bff;color:white;border:none;cursor:pointer;">Save</button>
    <button onclick="currentTab='contratos'; loadContratos()" style="width:100%;padding:10px;background:#6c757d;color:white;border:none;cursor:pointer;margin-top:10px;">Cancel</button>
    
    <hr style="margin:20px 0;border:none;border-top:1px solid #ccc;">
    <h4>💳 Payment History</h4>
    <button onclick="mostrarPagos('${contratoId}')" style="width:100%;padding:10px;background:#17a2b8;color:white;border:none;cursor:pointer;margin:10px 0;">View Payments</button>
    <button onclick="mostrarFormularioPago('${contratoId}')" style="width:100%;padding:10px;background:#28a745;color:white;border:none;cursor:pointer;">Add Payment</button>
  </div>`;
  document.getElementById('content').innerHTML = html;
}

// ===== SAVE DATA =====
async function guardarVehiculo() {
  const placa = document.getElementById('vehiculoPlaca').value;
  const marca = document.getElementById('vehiculoMarca').value;
  const modelo = document.getElementById('vehiculoModelo').value;
  const anio = parseInt(document.getElementById('vehiculoAnio').value);
  const precioBase = parseFloat(document.getElementById('vehiculoPrecio').value);
  
  if (!placa || !marca || !modelo || !anio || !precioBase) {
    alert('Fill all fields');
    return;
  }
  
  try {
    const res = await fetch(`${API}/vehiculos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ placa, marca, modelo, anio, precioBase })
    });
    if (res.ok) {
      alert('✅ Vehicle created');
      currentTab = 'vehiculos';
      loadVehiculos();
    } else alert('❌ Error: ' + await res.text());
  } catch (e) { alert('Error: ' + e.message); }
}

async function guardarCliente() {
  const nombreCompleto = document.getElementById('clienteNombre').value;
  const documentoIdentidad = document.getElementById('clienteDocumento').value;
  const email = document.getElementById('clienteEmail').value;
  const telefono = document.getElementById('clienteTelefono').value;
  
  if (!nombreCompleto || !documentoIdentidad || !email || !telefono) {
    alert('Fill all fields');
    return;
  }
  
  try {
    const res = await fetch(`${API}/clientes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombreCompleto, documentoIdentidad, email, telefono })
    });
    if (res.ok) {
      alert('✅ Customer created');
      currentTab = 'clientes';
      loadClientes();
    } else alert('❌ Error: ' + await res.text());
  } catch (e) { alert('Error: ' + e.message); }
}

async function crearAlquiler(vehiculoId) {
  const clienteId = document.getElementById('clienteId').value;
  const fechaInicio = document.getElementById('fechaInicio').value;
  const fechaFin = document.getElementById('fechaFin').value;
  const v = allVehiculos.find(x => x.id === vehiculoId);
  
  if (!clienteId || !fechaInicio || !fechaFin) {
    alert('Fill all fields');
    return;
  }
  
  try {
    const res = await fetch(`${API}/contratos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ vehiculoId, clienteId, fechaInicio, fechaFin, precioPorDia: v.precioBase })
    });
    if (res.ok) {
      alert('✅ Rental created');
      currentTab = 'contratos';
      loadContratos();
    } else alert('❌ Error: ' + await res.text());
  } catch (e) { alert('Error: ' + e.message); }
}

async function guardarEdicionContrato(contratoId) {
  const clienteId = document.getElementById('editClienteId').value;
  const fechaInicio = document.getElementById('editFechaInicio').value;
  const fechaFin = document.getElementById('editFechaFin').value;
  const precioPorDia = parseFloat(document.getElementById('editPrecio').value);
  const contrato = allContratos.find(c => c.id === contratoId);
  
  if (!clienteId || !fechaInicio || !fechaFin || !precioPorDia) {
    alert('Fill all fields');
    return;
  }
  
  try {
    const res = await fetch(`${API}/contratos/${contratoId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        vehiculoId: contrato.vehiculoId, 
        clienteId, 
        fechaInicio, 
        fechaFin, 
        precioPorDia,
        observaciones: null
      })
    });
    if (res.ok) {
      alert('✅ Rental updated');
      currentTab = 'contratos';
      loadContratos();
    } else {
      const error = await res.text();
      alert('❌ Error: ' + error);
    }
  } catch (e) { alert('Error: ' + e.message); }
}

async function cambiarEstadoContrato(contratoId, nuevoEstado) {
  try {
    const res = await fetch(`${API}/contratos/${contratoId}/estado`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevoEstado)
    });
    if (res.ok) {
      alert('✅ Status updated');
      currentTab = 'contratos';
      loadContratos();
    } else {
      const error = await res.text();
      alert('❌ Error: ' + error);
    }
  } catch (e) { alert('Error: ' + e.message); }
}

async function guardarMantenimiento() {
  const vehiculoId = document.getElementById('mantenimientoVehiculo').value;
  const fechaProgramada = document.getElementById('mantenimientoFecha').value;
  const tipo = parseInt(document.getElementById('mantenimientoTipo').value);
  const taller = document.getElementById('mantenimientoTaller').value;
  const notas = document.getElementById('mantenimientoNotas').value;
  
  if (!vehiculoId || !fechaProgramada || isNaN(tipo) || !taller) {
    alert('Fill all required fields');
    return;
  }
  
  try {
    const res = await fetch(`${API}/mantenimientos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ vehiculoId, fechaProgramada, tipo, taller, notas: notas || null })
    });
    if (res.ok) {
      alert('✅ Maintenance scheduled');
      currentTab = 'mantenimientos';
      loadMantenimientos();
    } else {
      const error = await res.text();
      alert('❌ Error: ' + error);
    }
  } catch (e) { alert('Error: ' + e.message); }
}

function editarMantenimiento(mantenimientoId) {
  const m = allMantenimientos.find(x => x.id === mantenimientoId);
  if (!m) return;
  
  const fecha = m.fechaProgramada.split('T')[0];
  const tipoText = m.tipo === 0 ? 'Preventive' : m.tipo === 1 ? 'Corrective' : 'Inspection';
  const estadoText = m.estado === 0 ? '📅 Scheduled' : m.estado === 1 ? '⏳ In Progress' : '✅ Completed';
  
  let html = `<div style="background:#f9f9f9;padding:20px;border-radius:8px;max-width:500px;margin:20px auto;">
    <h3>Edit Maintenance: ${m.vehiculoPlaca}</h3>
    <p><strong>Type:</strong> ${tipoText}</p>
    <p><strong>Workshop:</strong> ${m.taller}</p>
    <p><strong>Status:</strong> ${estadoText}</p>
    <label>Date:</label>
    <input type="date" id="editMantenimientoFecha" value="${fecha}" style="width:100%;padding:8px;margin:10px 0;">
    <label>Status:</label>
    <select id="editMantenimientoEstado" style="width:100%;padding:8px;margin:10px 0;">
      <option value="0" ${m.estado === 0 ? 'selected' : ''}>Scheduled</option>
      <option value="1" ${m.estado === 1 ? 'selected' : ''}>In Progress</option>
      <option value="2" ${m.estado === 2 ? 'selected' : ''}>Completed</option>
    </select>
    <label>Notes:</label>
    <textarea id="editMantenimientoNotas" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;height:80px;">${m.notas || ''}</textarea>
    <button onclick="guardarEdicionMantenimiento('${mantenimientoId}')" style="width:100%;padding:10px;background:#007bff;color:white;border:none;cursor:pointer;">Save</button>
    <button onclick="currentTab='mantenimientos'; loadMantenimientos()" style="width:100%;padding:10px;background:#6c757d;color:white;border:none;cursor:pointer;margin-top:10px;">Cancel</button>
  </div>`;
  document.getElementById('content').innerHTML = html;
}

async function guardarEdicionMantenimiento(mantenimientoId) {
  const fecha = document.getElementById('editMantenimientoFecha').value;
  const estado = parseInt(document.getElementById('editMantenimientoEstado').value);
  const notas = document.getElementById('editMantenimientoNotas').value;
  
  if (!fecha) {
    alert('Fill date');
    return;
  }
  
  try {
    const res = await fetch(`${API}/mantenimientos/${mantenimientoId}/estado`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ estado, fechaRealizado: null, notas: notas || null })
    });
    if (res.ok) {
      alert('✅ Maintenance updated');
      currentTab = 'mantenimientos';
      loadMantenimientos();
    } else {
      const error = await res.text();
      alert('❌ Error: ' + error);
    }
  } catch (e) { alert('Error: ' + e.message); }
}

async function guardarEdicionCliente(clienteId) {
  const nombreCompleto = document.getElementById('editClienteNombre').value;
  const documentoIdentidad = document.getElementById('editClienteDocumento').value;
  const email = document.getElementById('editClienteEmail').value;
  const telefono = document.getElementById('editClienteTelefono').value;
  
  if (!nombreCompleto || !documentoIdentidad || !email || !telefono) {
    alert('Fill all fields');
    return;
  }
  
  try {
    const res = await fetch(`${API}/clientes/${clienteId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombreCompleto, documentoIdentidad, email, telefono })
    });
    if (res.ok) {
      alert('✅ Customer updated');
      currentTab = 'clientes';
      loadClientes();
    } else {
      const error = await res.text();
      alert('❌ Error: ' + error);
    }
  } catch (e) { alert('Error: ' + e.message); }
}

async function eliminarCliente(clienteId) {
  if (!confirm('Are you sure you want to delete this customer?')) return;
  
  try {
    const res = await fetch(`${API}/clientes/${clienteId}`, {
      method: 'DELETE'
    });
    if (res.ok) {
      alert('✅ Customer deleted');
      currentTab = 'clientes';
      loadClientes();
    } else {
      const error = await res.text();
      alert('❌ Error: ' + error);
    }
  } catch (e) { alert('Error: ' + e.message); }
}

async function guardarEdicionVehiculo(vehiculoId) {
  const placa = document.getElementById('editVehiculoPlaca').value;
  const marca = document.getElementById('editVehiculoMarca').value;
  const modelo = document.getElementById('editVehiculoModelo').value;
  const anio = parseInt(document.getElementById('editVehiculoAnio').value);
  const precioBase = parseFloat(document.getElementById('editVehiculoPrecio').value);
  
  if (!placa || !marca || !modelo || !anio || !precioBase) {
    alert('Fill all fields');
    return;
  }
  
  try {
    const res = await fetch(`${API}/vehiculos/${vehiculoId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ placa, marca, modelo, anio, precioBase })
    });
    if (res.ok) {
      alert('✅ Vehicle updated');
      currentTab = 'vehiculos';
      loadVehiculos();
    } else {
      const error = await res.text();
      alert('❌ Error: ' + error);
    }
  } catch (e) { alert('Error: ' + e.message); }
}

async function eliminarVehiculo(vehiculoId) {
  if (!confirm('Are you sure you want to delete this vehicle?')) return;
  
  try {
    const res = await fetch(`${API}/vehiculos/${vehiculoId}`, {
      method: 'DELETE'
    });
    if (res.ok) {
      alert('✅ Vehicle deleted');
      currentTab = 'vehiculos';
      loadVehiculos();
    } else {
      const error = await res.text();
      alert('❌ Error: ' + error);
    }
  } catch (e) { alert('Error: ' + e.message); }
}

// ===== SEARCH =====
function buscar() {
  const query = document.getElementById('search').value.toLowerCase();
  if (!query) {
    if (currentTab === 'vehiculos') loadVehiculos();
    else if (currentTab === 'clientes') loadClientes();
    return;
  }
  
  if (currentTab === 'vehiculos') {
    const filtered = allVehiculos.filter(v => v.placa.toLowerCase().includes(query) || v.marca.toLowerCase().includes(query));
    renderVehiculos(filtered);
  } else if (currentTab === 'clientes') {
    const filtered = allClientes.filter(c => c.nombreCompleto.toLowerCase().includes(query));
    renderClientes(filtered);
  }
}

// ===== PAYMENTS =====
async function mostrarTabPagos() {
  let html = `<div style="background:#f9f9f9;padding:20px;border-radius:8px;">
    <h2>💳 Payments by Rental</h2>
    <p>Select a rental to view its payment history:</p>`;
  
  if (allContratos.length === 0) {
    html += '<p>No rentals available</p>';
  } else {
    html += '<table border="1" cellpadding="10" style="width:100%;border-collapse:collapse"><tr style="background:#f0f0f0"><th>Vehicle</th><th>Customer</th><th>Start</th><th>End</th><th>Action</th></tr>';
    for (const c of allContratos) {
      const inicio = new Date(c.fechaInicio).toLocaleDateString();
      const fin = new Date(c.fechaFin).toLocaleDateString();
      html += `<tr><td>${c.vehiculoPlaca || '-'}</td><td>${c.clienteNombre || '-'}</td><td>${inicio}</td><td>${fin}</td><td><button onclick="mostrarPagos('${c.id}')" style="padding:5px 10px;background:#007bff;color:white;border:none;cursor:pointer;">View Payments</button></td></tr>`;
    }
    html += '</table>';
  }
  
  html += '</div>';
  document.getElementById('content').innerHTML = html;
}

async function mostrarPagos(contratoId) {
  try {
    const res = await fetch(`${API}/pagos/contrato/${contratoId}`);
    const pagos = await res.json();
    const res2 = await fetch(`${API}/pagos/contrato/${contratoId}/total`);
    const { total } = await res2.json();
    
    let html = `<div style="background:#f9f9f9;padding:20px;border-radius:8px;max-width:600px;margin:20px auto;">
      <h3>💳 Payment History</h3>
      <p><strong>Total Paid:</strong> $${total}</p>`;
    
    if (pagos.length === 0) {
      html += '<p>No payments recorded</p>';
    } else {
      html += '<table border="1" cellpadding="10" style="width:100%;border-collapse:collapse"><tr style="background:#f0f0f0"><th>Date</th><th>Amount</th><th>Method</th><th>Reference</th><th>Notes</th></tr>';
      pagos.forEach(p => {
        const fecha = new Date(p.fechaPago).toLocaleDateString();
        html += `<tr><td>${fecha}</td><td>$${p.monto}</td><td>${p.metodoPago}</td><td>${p.referencia || '-'}</td><td>${p.notas || '-'}</td></tr>`;
      });
      html += '</table>';
    }
    
    html += `<button onclick="editarContrato('${contratoId}')" style="width:100%;padding:10px;background:#6c757d;color:white;border:none;cursor:pointer;margin-top:20px;">Back</button>
    </div>`;
    document.getElementById('content').innerHTML = html;
  } catch (e) { alert('Error: ' + e.message); }
}

function mostrarFormularioPago(contratoId) {
  let html = `<div style="background:#f9f9f9;padding:20px;border-radius:8px;max-width:500px;margin:20px auto;">
    <h3>💳 Register Payment</h3>
    <label>Amount:</label>
    <input type="number" id="pagoMonto" placeholder="0.00" step="0.01" style="width:100%;padding:8px;margin:10px 0;">
    <label>Payment Method:</label>
    <select id="pagoMetodo" style="width:100%;padding:8px;margin:10px 0;">
      <option value="Credit Card">Credit Card</option>
      <option value="Debit Card">Debit Card</option>
      <option value="Cash">Cash</option>
      <option value="Transfer">Bank Transfer</option>
    </select>
    <label>Transaction Reference (optional):</label>
    <input type="text" id="pagoReferencia" placeholder="e.g., TRN12345" style="width:100%;padding:8px;margin:10px 0;">
    <label>Notes (optional):</label>
    <textarea id="pagoNotas" placeholder="Additional notes..." style="width:100%;padding:8px;margin:10px 0;height:80px;"></textarea>
    <button onclick="guardarPago('${contratoId}')" style="width:100%;padding:10px;background:#28a745;color:white;border:none;cursor:pointer;">Save Payment</button>
    <button onclick="editarContrato('${contratoId}')" style="width:100%;padding:10px;background:#6c757d;color:white;border:none;cursor:pointer;margin-top:10px;">Cancel</button>
  </div>`;
  document.getElementById('content').innerHTML = html;
}

async function guardarPago(contratoId) {
  const monto = parseFloat(document.getElementById('pagoMonto').value);
  const metodoPago = document.getElementById('pagoMetodo').value;
  const referencia = document.getElementById('pagoReferencia').value || null;
  const notas = document.getElementById('pagoNotas').value || null;
  
  if (!monto || monto <= 0) {
    alert('Enter a valid amount');
    return;
  }
  
  try {
    const res = await fetch(`${API}/pagos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contratoId, monto, metodoPago, referencia, notas })
    });
    if (res.ok) {
      alert('✅ Payment registered');
      mostrarPagos(contratoId);
    } else alert('❌ Error: ' + await res.text());
  } catch (e) { alert('Error: ' + e.message); }
}

// ===== EVENTS =====
document.addEventListener('DOMContentLoaded', function() {
  const btnVehiculos = document.getElementById('tabVehiculos');
  const btnClientes = document.getElementById('tabClientes');
  const btnContratos = document.getElementById('tabContratos');
  const btnCitas = document.getElementById('tabCitas');
  const btnPagos = document.getElementById('tabPagos');
  const btnCrear = document.getElementById('btnCrear');
  const btnBuscar = document.getElementById('btnBuscar');
  const inputBuscar = document.getElementById('search');
  
  function updateActiveButton(tab) {
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    if (tab === 'vehiculos') btnVehiculos.classList.add('active');
    else if (tab === 'clientes') btnClientes.classList.add('active');
    else if (tab === 'contratos') btnContratos.classList.add('active');
    else if (tab === 'mantenimientos') btnCitas.classList.add('active');
    else if (tab === 'pagos') btnPagos.classList.add('active');
  }
  
  if (btnVehiculos) btnVehiculos.addEventListener('click', (e) => { e.preventDefault(); currentTab = 'vehiculos'; updateActiveButton('vehiculos'); loadVehiculos(); });
  if (btnClientes) btnClientes.addEventListener('click', (e) => { e.preventDefault(); currentTab = 'clientes'; updateActiveButton('clientes'); loadClientes(); });
  if (btnContratos) btnContratos.addEventListener('click', (e) => { e.preventDefault(); currentTab = 'contratos'; updateActiveButton('contratos'); loadContratos(); });
  if (btnCitas) btnCitas.addEventListener('click', (e) => { e.preventDefault(); currentTab = 'mantenimientos'; updateActiveButton('mantenimientos'); loadMantenimientos(); });
  if (btnPagos) btnPagos.addEventListener('click', (e) => { e.preventDefault(); currentTab = 'pagos'; updateActiveButton('pagos'); mostrarTabPagos(); });
  
  if (btnCrear) {
    btnCrear.addEventListener('click', () => {
      if (currentTab === 'vehiculos') showCrearVehiculo();
      else if (currentTab === 'clientes') showCrearCliente();
      else if (currentTab === 'contratos') alert('Click "Rent" on an available vehicle');
      else if (currentTab === 'mantenimientos') showCrearMantenimiento();
    });
  }
  
  if (btnBuscar) btnBuscar.addEventListener('click', buscar);
  if (inputBuscar) inputBuscar.addEventListener('keypress', (e) => { if (e.key === 'Enter') buscar(); });
  
  currentTab = 'vehiculos';
  updateActiveButton('vehiculos');
  loadVehiculos();
});

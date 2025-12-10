const API = 'http://localhost:5000/api';
let currentTab = 'vehiculos';
let allVehiculos = [];
let allClientes = [];
let allContratos = [];
let allMantenimientos = [];

// ===== CARGAR DATOS =====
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

// ===== RENDERIZAR DATOS =====
function renderVehiculos(vehiculos) {
  let html = '<h2>🚗 Vehículos</h2><table border="1" cellpadding="10" style="width:100%;border-collapse:collapse"><tr style="background:#f0f0f0"><th>Placa</th><th>Marca</th><th>Modelo</th><th>Año</th><th>Estado</th><th>Precio</th><th>Acción</th></tr>';
  if (vehiculos.length === 0) html += '<tr><td colspan="7">No hay vehículos</td></tr>';
  else vehiculos.forEach(v => {
    const estado = v.estado === 0 ? '✅ Disponible' : '❌ No Disponible';
    html += `<tr><td>${v.placa}</td><td>${v.marca}</td><td>${v.modelo}</td><td>${v.anio}</td><td>${estado}</td><td>$${v.precioBase}</td><td><button onclick="detallesVehiculo('${v.id}')" style="padding:5px 10px;background:#007bff;color:white;border:none;cursor:pointer;">Ver</button></td></tr>`;
  });
  html += '</table>';
  document.getElementById('content').innerHTML = html;
}

function renderClientes(clientes) {
  let html = '<h2>👥 Clientes</h2><table border="1" cellpadding="10" style="width:100%;border-collapse:collapse"><tr style="background:#f0f0f0"><th>Nombre</th><th>Documento</th><th>Email</th><th>Teléfono</th></tr>';
  if (clientes.length === 0) html += '<tr><td colspan="4">No hay clientes</td></tr>';
  else clientes.forEach(c => html += `<tr><td>${c.nombreCompleto}</td><td>${c.documentoIdentidad}</td><td>${c.email}</td><td>${c.telefono}</td></tr>`);
  html += '</table>';
  document.getElementById('content').innerHTML = html;
}

function renderContratos(contratos) {
  let html = '<h2>📝 Alquileres</h2><table border="1" cellpadding="10" style="width:100%;border-collapse:collapse"><tr style="background:#f0f0f0"><th>Vehículo</th><th>Cliente</th><th>Inicio</th><th>Fin</th><th>Precio/Día</th></tr>';
  if (contratos.length === 0) html += '<tr><td colspan="5">No hay alquileres</td></tr>';
  else contratos.forEach(c => {
    const inicio = new Date(c.fechaInicio).toLocaleDateString();
    const fin = new Date(c.fechaFin).toLocaleDateString();
    html += `<tr><td>${c.vehiculoPlaca || '-'}</td><td>${c.clienteNombre || '-'}</td><td>${inicio}</td><td>${fin}</td><td>$${c.precioPorDia}</td></tr>`;
  });
  html += '</table>';
  document.getElementById('content').innerHTML = html;
}

function renderMantenimientos(mantenimientos) {
  let html = '<h2>🔧 Mantenimientos</h2><table border="1" cellpadding="10" style="width:100%;border-collapse:collapse"><tr style="background:#f0f0f0"><th>Vehículo</th><th>Fecha</th><th>Tipo</th><th>Taller</th></tr>';
  if (mantenimientos.length === 0) html += '<tr><td colspan="4">No hay mantenimientos</td></tr>';
  else mantenimientos.forEach(m => {
    const fecha = new Date(m.fechaProgramada).toLocaleDateString();
    html += `<tr><td>${m.vehiculoPlaca || '-'}</td><td>${fecha}</td><td>${m.tipo}</td><td>${m.taller}</td></tr>`;
  });
  html += '</table>';
  document.getElementById('content').innerHTML = html;
}

// ===== DETALLES Y FORMULARIOS =====
function detallesVehiculo(id) {
  const v = allVehiculos.find(x => x.id === id);
  if (!v) return;
  const estado = v.estado === 0 ? '✅ Disponible' : '❌ No Disponible';
  let html = `<div style="background:#f9f9f9;padding:20px;border-radius:8px;max-width:500px;margin:20px auto;">
    <h3>${v.marca} ${v.modelo}</h3>
    <p><strong>Placa:</strong> ${v.placa}</p><p><strong>Año:</strong> ${v.anio}</p><p><strong>Precio/Día:</strong> $${v.precioBase}</p>
    <p><strong>Estado:</strong> ${estado}</p>
    <button onclick="currentTab='vehiculos'; loadVehiculos()" style="padding:10px 20px;background:#6c757d;color:white;border:none;cursor:pointer;">Volver</button>
    ${v.estado === 0 ? `<button onclick="showAlquilarForm('${id}')" style="padding:10px 20px;background:#28a745;color:white;border:none;cursor:pointer;margin-left:10px;">Alquilar</button>` : ''}
  </div>`;
  document.getElementById('content').innerHTML = html;
}

function showAlquilarForm(vehiculoId) {
  const v = allVehiculos.find(x => x.id === vehiculoId);
  if (!v) return;
  let clientesOpts = '<option value="">-- Seleccionar Cliente --</option>';
  allClientes.forEach(c => clientesOpts += `<option value="${c.id}">${c.nombreCompleto}</option>`);
  
  let html = `<div style="background:#f9f9f9;padding:20px;border-radius:8px;max-width:500px;margin:20px auto;">
    <h3>Alquilar: ${v.marca} ${v.modelo}</h3>
    <select id="clienteId" style="width:100%;padding:8px;margin:10px 0;"><${clientesOpts}</select>
    <input type="date" id="fechaInicio" style="width:100%;padding:8px;margin:10px 0;">
    <input type="date" id="fechaFin" style="width:100%;padding:8px;margin:10px 0;">
    <button onclick="crearAlquiler('${vehiculoId}')" style="width:100%;padding:10px;background:#28a745;color:white;border:none;cursor:pointer;">Confirmar Alquiler</button>
    <button onclick="detallesVehiculo('${vehiculoId}')" style="width:100%;padding:10px;background:#6c757d;color:white;border:none;cursor:pointer;margin-top:10px;">Cancelar</button>
  </div>`;
  document.getElementById('content').innerHTML = html;
}

function showCrearVehiculo() {
  let html = `<div style="background:#f9f9f9;padding:20px;border-radius:8px;max-width:500px;margin:20px auto;">
    <h3>Crear Vehículo</h3>
    <input type="text" id="vehiculoPlaca" placeholder="Placa" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <input type="text" id="vehiculoMarca" placeholder="Marca" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <input type="text" id="vehiculoModelo" placeholder="Modelo" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <input type="number" id="vehiculoAnio" placeholder="Año" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <input type="number" id="vehiculoPrecio" placeholder="Precio/Día" step="0.01" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <button onclick="guardarVehiculo()" style="width:100%;padding:10px;background:#007bff;color:white;border:none;cursor:pointer;">Crear</button>
    <button onclick="currentTab='vehiculos'; loadVehiculos()" style="width:100%;padding:10px;background:#6c757d;color:white;border:none;cursor:pointer;margin-top:10px;">Cancelar</button>
  </div>`;
  document.getElementById('content').innerHTML = html;
}

function showCrearCliente() {
  let html = `<div style="background:#f9f9f9;padding:20px;border-radius:8px;max-width:500px;margin:20px auto;">
    <h3>Crear Cliente</h3>
    <input type="text" id="clienteNombre" placeholder="Nombre Completo" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <input type="text" id="clienteDocumento" placeholder="Documento" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <input type="email" id="clienteEmail" placeholder="Email" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <input type="tel" id="clienteTelefono" placeholder="Teléfono" style="width:100%;padding:8px;margin:10px 0;box-sizing:border-box;">
    <button onclick="guardarCliente()" style="width:100%;padding:10px;background:#007bff;color:white;border:none;cursor:pointer;">Crear</button>
    <button onclick="currentTab='clientes'; loadClientes()" style="width:100%;padding:10px;background:#6c757d;color:white;border:none;cursor:pointer;margin-top:10px;">Cancelar</button>
  </div>`;
  document.getElementById('content').innerHTML = html;
}

// ===== GUARDAR DATOS =====
async function guardarVehiculo() {
  const placa = document.getElementById('vehiculoPlaca').value;
  const marca = document.getElementById('vehiculoMarca').value;
  const modelo = document.getElementById('vehiculoModelo').value;
  const anio = parseInt(document.getElementById('vehiculoAnio').value);
  const precioBase = parseFloat(document.getElementById('vehiculoPrecio').value);
  
  if (!placa || !marca || !modelo || !anio || !precioBase) {
    alert('Completa todos los campos');
    return;
  }
  
  try {
    const res = await fetch(`${API}/vehiculos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ placa, marca, modelo, anio, precioBase })
    });
    if (res.ok) {
      alert('✅ Vehículo creado');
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
    alert('Completa todos los campos');
    return;
  }
  
  try {
    const res = await fetch(`${API}/clientes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombreCompleto, documentoIdentidad, email, telefono })
    });
    if (res.ok) {
      alert('✅ Cliente creado');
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
    alert('Completa todos los campos');
    return;
  }
  
  try {
    const res = await fetch(`${API}/contratos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ vehiculoId, clienteId, fechaInicio, fechaFin, precioPorDia: v.precioBase })
    });
    if (res.ok) {
      alert('✅ Alquiler creado');
      currentTab = 'contratos';
      loadContratos();
    } else alert('❌ Error: ' + await res.text());
  } catch (e) { alert('Error: ' + e.message); }
}

// ===== BUSCAR =====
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

// ===== EVENTOS =====
document.addEventListener('DOMContentLoaded', function() {
  const btnVehiculos = document.getElementById('tabVehiculos');
  const btnClientes = document.getElementById('tabClientes');
  const btnContratos = document.getElementById('tabContratos');
  const btnCitas = document.getElementById('tabCitas');
  const btnCrear = document.getElementById('btnCrear');
  const btnBuscar = document.getElementById('btnBuscar');
  const inputBuscar = document.getElementById('search');
  
  if (btnVehiculos) btnVehiculos.addEventListener('click', (e) => { e.preventDefault(); currentTab = 'vehiculos'; loadVehiculos(); });
  if (btnClientes) btnClientes.addEventListener('click', (e) => { e.preventDefault(); currentTab = 'clientes'; loadClientes(); });
  if (btnContratos) btnContratos.addEventListener('click', (e) => { e.preventDefault(); currentTab = 'contratos'; loadContratos(); });
  if (btnCitas) btnCitas.addEventListener('click', (e) => { e.preventDefault(); currentTab = 'mantenimientos'; loadMantenimientos(); });
  
  if (btnCrear) {
    btnCrear.addEventListener('click', () => {
      if (currentTab === 'vehiculos') showCrearVehiculo();
      else if (currentTab === 'clientes') showCrearCliente();
      else if (currentTab === 'contratos') alert('Haz clic en "Alquilar" en un vehículo');
    });
  }
  
  if (btnBuscar) btnBuscar.addEventListener('click', buscar);
  if (inputBuscar) inputBuscar.addEventListener('keypress', (e) => { if (e.key === 'Enter') buscar(); });
  
  currentTab = 'vehiculos';
  loadVehiculos();
});

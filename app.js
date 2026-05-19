// Datos mock usados si no hay datos en localStorage
const MOCK = {
  ingreso: 2000,
  categorias: [
    { name: 'Alquiler', amount: 600 },
    { name: 'Comida', amount: 350 },
    { name: 'Transporte', amount: 80 },
    { name: 'Ocio', amount: 120 }
  ]
};

// Selectores
const form = document.getElementById('budget-form');
const ingresoInput = document.getElementById('ingreso');
const categoriesContainer = document.getElementById('categories');
const resultsSection = document.getElementById('results');
const totalGastosEl = document.getElementById('total-gastos');
const saldoEl = document.getElementById('saldo');
const barsContainer = document.getElementById('bars');
const addBtn = document.getElementById('add-category');
const saveBtn = document.getElementById('save-local');
const clearBtn = document.getElementById('clear-local');

let categoryCounter = 4; // coincide con filas iniciales
const STORAGE_KEY = 'budget:last';

// Utilidades
function formatCurrency(n){
  return Number(n).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});
}

function showError(input, message){
  const id = input.getAttribute('id') + '-error';
  const err = document.getElementById(id);
  if(err){ err.textContent = message; input.setAttribute('aria-invalid','true'); }
}
function clearError(input){
  const id = input.getAttribute('id') + '-error';
  const err = document.getElementById(id);
  if(err){ err.textContent = ''; input.removeAttribute('aria-invalid'); }
}

function clearAllErrors(){
  // limpiar mensajes de error y atributos aria-invalid
  const errs = document.querySelectorAll('.error');
  errs.forEach(e=>{ e.textContent = ''; });
  const invalids = document.querySelectorAll('[aria-invalid="true"]');
  invalids.forEach(i=>i.removeAttribute('aria-invalid'));
}

// Validación separada para poder reutilizar antes de guardar
function validateInputs(){
  clearAllErrors();
  let firstError = null;
  const ingresoVal = parseFloat(ingresoInput.value);
  if(isNaN(ingresoVal) || ingresoVal < 0){
    showError(ingresoInput,'Ingrese un número válido >= 0');
    firstError = firstError || ingresoInput;
  }

  const cats = readCategories();
  cats.forEach(c => { if(c.amount < 0){ showError(c.amountInput,'El monto debe ser >= 0'); firstError = firstError || c.amountInput } });

  if(firstError){ firstError.focus(); return false; }
  return true;
}

// Renderizar barras de porcentaje
function renderBars(items, total){
  barsContainer.innerHTML = '';
  items.forEach(it => {
    const percent = total > 0 ? (it.amount / total) * 100 : 0;
    const row = document.createElement('div'); row.className = 'bar-row';

    const label = document.createElement('div'); label.className = 'bar-label'; label.textContent = it.name;
    const wrap = document.createElement('div'); wrap.className = 'bar-wrap';
    const bar = document.createElement('div'); bar.className = 'bar'; bar.style.width = Math.max(0,Math.min(100,percent)) + '%';
    wrap.appendChild(bar);

    const pct = document.createElement('div'); pct.className = 'bar-percent'; pct.textContent = percent.toFixed(1) + '%';

    row.appendChild(label); row.appendChild(wrap); row.appendChild(pct);
    barsContainer.appendChild(row);
  })
}

// Leer categorías desde DOM
function readCategories(){
  const rows = Array.from(categoriesContainer.querySelectorAll('.category-row'));
  return rows.map(r => {
    const name = r.querySelector('input[type="text"]').value.trim() || 'Sin nombre';
    const amountInput = r.querySelector('input[type="number"]');
    const amount = parseFloat(amountInput.value) || 0;
    return { name, amount, amountInput };
  });
}

// Calcular y mostrar resultados
function calculate(e){
  if(e) e.preventDefault();
  // Validar antes de calcular
  if(!validateInputs()) return;

  const ingresoVal = parseFloat(ingresoInput.value);
  const cats = readCategories();

  const totalGastos = cats.reduce((s,c)=>s+c.amount,0);
  const saldo = ingresoVal - totalGastos;

  totalGastosEl.textContent = formatCurrency(totalGastos);
  saldoEl.textContent = formatCurrency(saldo);
  renderBars(cats, totalGastos);

  resultsSection.hidden = false;
}

// Añadir fila de categoría
function addCategory(){
  const idx = categoryCounter++;
  const row = document.createElement('div'); row.className = 'category-row';

  const label1 = document.createElement('label'); label1.setAttribute('for', `cat-name-${idx}`); label1.textContent = 'Categoría';
  const nameInput = document.createElement('input'); nameInput.type = 'text'; nameInput.id = `cat-name-${idx}`; nameInput.name = `cat-name-${idx}`; nameInput.value = '';

  const label2 = document.createElement('label'); label2.setAttribute('for', `cat-amount-${idx}`); label2.textContent = 'Monto';
  const amtInput = document.createElement('input'); amtInput.type = 'number'; amtInput.id = `cat-amount-${idx}`; amtInput.name = `cat-amount-${idx}`; amtInput.min = '0'; amtInput.step = '0.01'; amtInput.value = '0';

  const err = document.createElement('div'); err.className = 'error'; err.id = `${amtInput.id}-error`; err.setAttribute('aria-live','polite');

  row.appendChild(label1); row.appendChild(nameInput); row.appendChild(label2); row.appendChild(amtInput); row.appendChild(err);
  categoriesContainer.appendChild(row);
}

// Guardar/recuperar de localStorage
function saveLocal(){
  // validar antes de guardar
  if(!validateInputs()){
    alert('Corrija los errores antes de guardar.');
    return;
  }
  const ingresoVal = parseFloat(ingresoInput.value) || 0;
  const cats = readCategories().map(c=>({name:c.name,amount:c.amount}));
  const payload = { ingreso: ingresoVal, categorias: cats };
  try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(payload)); alert('Datos guardados en localStorage'); }
  catch(err){ alert('No se pudo guardar en localStorage'); }
}
function clearLocal(){ localStorage.removeItem(STORAGE_KEY); alert('Datos guardados borrados'); }
function loadLocalOrMock(){
  const raw = localStorage.getItem(STORAGE_KEY);
  const data = raw ? JSON.parse(raw) : MOCK;

  ingresoInput.value = data.ingreso;
  // Asegurar que haya filas para cada categoría
  const existingRows = categoriesContainer.querySelectorAll('.category-row');
  // Si hay menos filas que categorias, añadir
  while(existingRows.length < data.categorias.length){ addCategory(); }
  const rows = categoriesContainer.querySelectorAll('.category-row');
  data.categorias.forEach((c,i)=>{
    const nameInput = rows[i].querySelector('input[type="text"]');
    const amtInput = rows[i].querySelector('input[type="number"]');
    nameInput.value = c.name;
    amtInput.value = c.amount;
  });
}

// Event listeners
form.addEventListener('submit', calculate);
addBtn.addEventListener('click', addCategory);
saveBtn.addEventListener('click', saveLocal);
clearBtn.addEventListener('click', clearLocal);
form.addEventListener('reset', ()=>{
  // limpiar interfaz: ocultar resultados y errores
  setTimeout(()=>{ // esperar que el browser reseteé los inputs
    resultsSection.hidden = true;
    clearAllErrors();
  }, 0);
});

// Inicializar
document.addEventListener('DOMContentLoaded', ()=>{
  loadLocalOrMock();
});

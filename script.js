let chaufas = 0;
let tallarines = 0;
let kamlu = 0;
let combos = 0;

let recaudacionTotal = 0;


function ejecutar()
{

  // VARIABLES DEL MENU
  let tipo = prompt(

    "Seleccione un plato:" +
    "\n1. Chaufa = S/15" +
    "\n2. Tallarin Saltado = S/14" +
    "\n3. Kam Lu Wantan = S/20" +
    "\n4. Combo Especial = S/25"

  );

  let plato = "";
  let precio = 0;

  // Condicion

  if (tipo == "1")

  {

    plato = "Chaufa";
    precio = 15;
    chaufas = chaufas + 1;

  }

  else if (tipo == "2")

  {
    plato = "Tallarin Saltado";
    precio = 14;
    tallarines = tallarines + 1;
  }

  else if (tipo == "3")

  {
    plato = "Kam Lu Wantan";
    precio = 20;
    kamlu = kamlu + 1;
  }

  else if (tipo == "4")

  {
    plato = "Combo Especial";
    precio = 25;
    combos = combos + 1;
  }



  // VARIABLE CANTIDAD

  let cantidad = parseInt(prompt("Ingrese la cantidad de platos"));

  
  //Condicion
   // VALIDAR CANTIDAD
    if (cantidad <= 0)
    {
      alert("Cantidad no valida");
    }

   // CONFIRMAR SI SUPERA 10

    else if (cantidad > 10)
    {
      alert("¿Esta seguro de pedir esa cantidad?");
    }
    else
    {
      alert("Cantidad registrada correctamente");
    }

  // LIMITE DE STOCK

  if (plato == "Chaufa" && cantidad > 65)
  {
    alert("No hay suficiente stock de Chaufa");
  }

  else if (plato == "Tallarin Saltado" && cantidad > 55)
  {
    alert("No hay suficiente stock de Tallarin Saltado");
  }

  else if (plato == "Kam Lu Wantan" && cantidad > 40)
  {
    alert("No hay suficiente stock de Kam Lu Wantan");
  }
  else if (plato == "Combo Especial" && cantidad > 40)
  {
    alert("No hay suficiente stock de Combo Especial");
  }
  else
  {
    alert("Stock disponible");
  }



  // VARIABLE DE DESCUENTO
  let descuento = 0;
  // VARIABLES DE CALCULOS

  let subtotal = 0;

  let total = 0;

  // Condicion de descuento

  if (subtotal >= 200)
  {
    descuento = 0.15;
  }
  else if (subtotal >= 100)
  {
    descuento = 0.10;
  }
  else
  {
    descuento = 0;
  }

  //CALCULOS

  subtotal = precio * cantidad;
  total = subtotal - (subtotal * descuento);
  recaudacionTotal = recaudacionTotal + total;

  // RESULTADOS

  alert(

    "----- PEDIDO CHIFA -----" +

    "\nPlato: " + plato +

    "\nCantidad: " + cantidad +

    "\nSubtotal: S/ " + subtotal +

    "\nDescuento: " + (descuento * 100) + "%" +

    "\nTotal a pagar: S/ " + total

  );



  // PREGUNTAR SI QUIERE CONTINUAR

  let continuar = prompt("¿Desea hacer otro pedido? si / no");
  if (continuar == "si")

  {
    ejecutar();
  }
  else
  {

    // REPORTE GENERAL

    alert(
      "----- REPORTE GENERAL -----" +
      "\nChaufas: " + chaufas +
      "\nTallarines Saltados: " + tallarines +
      "\nKam Lu Wantan: " + kamlu +
      "\nCombos Especiales: " + combos +
      "\nRecaudacion Total: S/ " + recaudacionTotal

    );

  }

}
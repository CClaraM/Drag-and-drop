function allowDrop(ev) {
      ev.preventDefault();
      ev.currentTarget.classList.add("dragover");
    }

    function drag(ev) {
      ev.dataTransfer.setData("text", ev.target.id);
    }

    function drop(ev) {
        ev.preventDefault();
        const data = ev.dataTransfer.getData("text");
        const item = document.getElementById(data);
        const column = ev.currentTarget; // columna de destino

        // Mover el item a la columna
        column.appendChild(item);
        column.classList.remove("dragover");

        // Mostrar alerta con SweetAlert2
        Swal.fire({
            icon: "info",
            title: "Item movido",
            text: `Usted arrojo el item "${item.id}" en la columna "${column.id}"`
        })

        // registrar en historial
        registrarMovimiento(item.id, column.id);

    }

    function registrarMovimiento(itemId, columnId) {
        const historial = document.querySelector("#historial");
        const fila = document.createElement("tr");

        // fecha y hora
        const hora = new Date().toLocaleTimeString();

        fila.innerHTML = `
            <td>${itemId}</td>
            <td>${columnId}</td>
            <td>${hora}</td>
        `;

        historial.appendChild(fila);
    }

    // Quitar highlight cuando sale del área
    document.querySelectorAll(".kanban-column").forEach(col => {
      col.addEventListener("dragleave", () => col.classList.remove("dragover"));
    });
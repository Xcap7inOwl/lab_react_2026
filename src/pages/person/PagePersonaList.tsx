export default function PagePersonaList() {
  return (
    <div>
      {" "}
      <h1>Lista de Personas</h1>
      <hr />
      <div className="grid bm-8">
        <table className="table">
          <tr>
            <th>Id</th>
            <th>Nombres</th>
            <th>Apellidos</th>
            <th>DNI</th>
            <th>Sexo</th>
            <th>Correo</th>
            <th>Opciones</th>
          </tr>
          <tr>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td>
              <span style={{ cursor: "pointer" }}>
                [<i className="bi bi-trash text-danger"></i> Eliminar]
              </span>
              <a>
                [<i className="bi bi-pencil-fill text-primary"></i> Editar]
              </a>
            </td>
          </tr>
        </table>
      </div>
    </div>
  );
}

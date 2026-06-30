import { usePersonForm } from "../../hooks/usePersonForm";

export default function PagePersonNew() {
  const {
    handleChange,
    handleSubmit,
    handleReset,
    errores,
    enviado,
    setEnviado,
  } = usePersonForm();
  return (
    <div>
      {enviado && (
        <div
          className="alert alert-success alert-dismissible fade show"
          role="alert"
        >
          <strong>Éxito!</strong>Formulario enviado con éxito.
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="alert"
            onClick={() => setEnviado(false)}
          ></button>
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <fieldset>
          <div>
            <input type="hidden" id="id" />
          </div>
          <div className="row mb-3">
            <label className="col-sm-2 col-form-label" htmlFor="nombres">
              Nombres
            </label>
            <div className="col-sm-10">
              <input
                type="text"
                onChange={(e) => handleChange("nombres", e.target.value)}
                className={`form-control ${errores.nombres ? "is-invalid" : ""}`}
                id="nombres"
                required
                placeholder="Nombres"
              />
              {errores.nombres && (
                <div className="invalid-feedback">{errores.nombres}</div>
              )}
            </div>
          </div>
          <div className="row mb-3">
            <label className="col-sm-2 col-form-label" htmlFor="apellidos">
              Apellidos
            </label>
            <div className="col-sm-10">
              <input
                type="text"
                onChange={(e) => handleChange("apellidos", e.target.value)}
                className={`form-control ${errores.apellidos ? "is-invalid" : ""}`}
                id="apellidos"
                required
                placeholder="Apellidos"
              />
              {errores.apellidos && (
                <div className="invalid-feedback">{errores.apellidos}</div>
              )}
            </div>
          </div>
          <div className="row mb-3">
            <label className="col-sm-2 col-form-label" htmlFor="dni">
              DNI
            </label>
            <div className="col-sm-10">
              <input
                type="text"
                onChange={(e) => handleChange("dni", e.target.value)}
                className={`form-control ${errores.dni ? "is-invalid" : ""}`}
                id="dni"
                required
                placeholder="DNI"
              />
              {errores.dni && (
                <div className="invalid-feedback">{errores.dni}</div>
              )}
            </div>
          </div>
          <div className="row mb-3">
            <label className="col-sm-2 col-form-label" htmlFor="sexo">
              Sexo
            </label>
            <div className="col-sm-10">
              <select className="form-select" id="sexo">
                <option value="">Seleccione</option>
              </select>
            </div>
          </div>
          <div className="row mb-3">
            <label className="col-sm-2 col-form-label" htmlFor="email">
              Email
            </label>
            <div className="col-sm-10">
              <input
                type="email"
                onChange={(e) => handleChange("email", e.target.value)}
                className={`form-control ${errores.email ? "is-invalid" : ""}`}
                id="email"
                required
                placeholder="Correo"
              />
              {errores.email && (
                <div className="invalid-feedback">{errores.email}</div>
              )}
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-sm-2"></div>
            <div className="col-sm-10 text-center">
              <button
                type="button"
                onClick={handleReset}
                className="btn btn-secondary"
              >
                Limpiar
              </button>
              &nbsp;&nbsp;
              <button type="submit" className="btn btn-primary">
                Guardar
              </button>
            </div>
          </div>
        </fieldset>
      </form>
    </div>
  );
}

import React from "react";

export default function PagePersonView() {
  return (
    <div>
      <fieldset>
        <div className="row mb-3">
          <label className="col-sm-2 col-form-label" htmlFor="codigo">
            Código
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="codigo"
              value=""
              disabled
            />
          </div>
        </div>
        <div className="row mb-3">
          <label className="col-sm-2 col-form-label" htmlFor="nombres">
            Nombres
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="nombres"
              value=""
              disabled
            />
          </div>
        </div>
        <div className="row mb-3">
          <label className="col-sm-2 col-form-label" htmlFor="apellidos">
            Apellidos
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="apellidos"
              value=""
              disabled
            />
          </div>
        </div>
        <div className="row mb-3">
          <label className="col-sm-2 col-form-label" htmlFor="dni">
            DNI
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="dni"
              value=""
              disabled
            />
          </div>
        </div>
        <div className="row mb-3">
          <label className="col-sm-2 col-form-label" htmlFor="sexo">
            Sexo
          </label>
          <div className="col-sm-10">
            <input
              type="text"
              className="form-control"
              id="sexo"
              value=""
              disabled
            />
          </div>
        </div>
        <div className="row mb-3">
          <label className="col-sm-2 col-form-label" htmlFor="email">
            Email
          </label>
          <div className="col-sm-10">
            <input
              type="email"
              className="form-control"
              id="email"
              value=""
              disabled
            />
          </div>
        </div>
      </fieldset>
    </div>
  );
}

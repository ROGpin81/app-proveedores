import ProveedorForm from './components/ProveedorForm'
import ProveedoresTable from './components/ProveedoresTable'
import { useProveedores } from './hooks/useProveedores'

function App() {
  const {
    proveedores,
    proveedorSeleccionado,
    guardarProveedor,
    iniciarEdicion,
    cancelarEdicion,
    eliminarProveedor,
  } = useProveedores()

  return (
    <div className="min-h-screen bg-slate-100">
      {/* BARRA SUPERIOR */}
      <header className="bg-blue-700 py-4 shadow-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4">
          <h1 className="text-lg font-bold text-white md:text-2xl">
            Aplicación Web para Proveedores
          </h1>
          <span className="hidden text-xs text-blue-100 md:inline">
            Gestión de proveedores con React, TypeScript y Local Storage
          </span>
        </div>
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main className="mx-auto max-w-6xl px-4 py-8">
        {/* Grid más amplio: 2 columnas para formulario, 3 para tabla */}
        <div className="grid gap-6 lg:grid-cols-5">
          {/* Formulario: ocupa 2 columnas en pantallas grandes */}
          <section className="lg:col-span-2">
            <ProveedorForm
              onSubmit={guardarProveedor}
              proveedorEnEdicion={proveedorSeleccionado}
              onCancelarEdicion={cancelarEdicion}
            />
          </section>

          {/* Tabla: ocupa 3 columnas en pantallas grandes */}
          <section className="lg:col-span-3">
            <ProveedoresTable
              proveedores={proveedores}
              onEditar={iniciarEdicion}
              onEliminar={eliminarProveedor}
            />
          </section>
        </div>
      </main>

      {/* PIE DE PÁGINA */}
      <footer className="mt-8 border-t border-slate-200 bg-white py-4">
        <div className="mx-auto max-w-6xl px-4 text-center text-xs text-slate-500">
          Datos almacenados localmente en el navegador (Local Storage). |
          Proyecto React + TypeScript + TailwindCSS.
        </div>
      </footer>
    </div>
  )
}

export default App

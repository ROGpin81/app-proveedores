import type { Proveedor } from '../types/proveedor'

interface ProveedoresTableProps {
  proveedores: Proveedor[]
  onEditar: (id: string) => void
  onEliminar: (id: string) => void
}

function ProveedoresTable({
  proveedores,
  onEditar,
  onEliminar,
}: ProveedoresTableProps) {
  if (proveedores.length === 0) {
    return (
      <div className="rounded-lg bg-white p-6 text-center text-sm text-gray-500 shadow-md">
        No hay proveedores registrados. Agrega el primero usando el formulario.
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-lg bg-white p-4 shadow-md">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-2 text-left font-medium text-gray-700">
              Nombre
            </th>
            <th className="px-4 py-2 text-left font-medium text-gray-700">
              Contacto
            </th>
            <th className="px-4 py-2 text-left font-medium text-gray-700">
              Teléfono
            </th>
            <th className="px-4 py-2 text-left font-medium text-gray-700">
              Email
            </th>
            <th className="px-4 py-2 text-left font-medium text-gray-700">
              Tipo
            </th>
            <th className="px-4 py-2 text-left font-medium text-gray-700">
              Estado
            </th>
            <th className="px-4 py-2 text-left font-medium text-gray-700">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {proveedores.map((proveedor) => (
            <tr key={proveedor.id}>
              <td className="px-4 py-2 font-medium text-gray-900">
                {proveedor.nombre}
              </td>
              <td className="px-4 py-2 text-gray-700">
                {proveedor.contacto}
              </td>
              <td className="px-4 py-2 text-gray-700">
                {proveedor.telefono}
              </td>
              <td className="px-4 py-2 text-gray-700">
                {proveedor.email}
              </td>
              <td className="px-4 py-2 text-gray-700">
                {proveedor.tipo}
              </td>
              <td className="px-4 py-2">
                <span
                  className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${
                    proveedor.estado === 'ACTIVO'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {proveedor.estado}
                </span>
              </td>
              <td className="px-4 py-2">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onEditar(proveedor.id)}
                    className="rounded-md bg-yellow-500 px-3 py-1 text-xs font-semibold text-white hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => onEliminar(proveedor.id)}
                    className="rounded-md bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400"
                  >
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ProveedoresTable

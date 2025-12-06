import { useEffect, useState, type FormEvent } from 'react'
import Input from './Input'
import type {
  EstadoProveedor,
  Proveedor,
  ProveedorFormulario,
  TipoProveedor,
} from '../types/proveedor'

interface ProveedorFormProps {
  onSubmit: (datos: ProveedorFormulario) => void
  proveedorEnEdicion: Proveedor | null
  onCancelarEdicion: () => void
}

const ESTADOS: EstadoProveedor[] = ['ACTIVO', 'INACTIVO']
const TIPOS: TipoProveedor[] = ['NACIONAL', 'INTERNACIONAL']

const VALOR_INICIAL: ProveedorFormulario = {
  nombre: '',
  contacto: '',
  telefono: '',
  email: '',
  direccion: '',
  estado: 'ACTIVO',
  tipo: 'NACIONAL',
}

function ProveedorForm({
  onSubmit,
  proveedorEnEdicion,
  onCancelarEdicion,
}: ProveedorFormProps) {
  const [form, setForm] = useState<ProveedorFormulario>(VALOR_INICIAL)

  // Cuando cambiamos el proveedor en edición, cargamos sus datos al formulario
  useEffect(() => {
    if (proveedorEnEdicion) {
      const {
        nombre,
        contacto,
        telefono,
        email,
        direccion,
        estado,
        tipo,
      } = proveedorEnEdicion

      setForm({
        nombre,
        contacto,
        telefono,
        email,
        direccion,
        estado,
        tipo,
      })
    } else {
      setForm(VALOR_INICIAL)
    }
  }, [proveedorEnEdicion])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    onSubmit(form)
  }

  const estaEditando = Boolean(proveedorEnEdicion)

  return (
    <div className="rounded-lg bg-white p-6 shadow-md">
      <h2 className="mb-4 text-lg font-semibold text-gray-800">
        {estaEditando ? 'Editar Proveedor' : 'Registrar Proveedor'}
      </h2>

      <form onSubmit={handleSubmit}>
        <Input
          id="nombre"
          name="nombre"
          label="Nombre del proveedor"
          type="text"
          placeholder="Ej: Suministros Centro"
          value={form.nombre}
          onChange={handleChange}
        />

        <Input
          id="contacto"
          name="contacto"
          label="Nombre del contacto"
          type="text"
          placeholder="Ej: Alejandro López"
          value={form.contacto}
          onChange={handleChange}
        />

        <Input
          id="telefono"
          name="telefono"
          label="Teléfono"
          type="tel"
          placeholder="Ej: 99887766"
          value={form.telefono}
          onChange={handleChange}
        />

        <Input
          id="email"
          name="email"
          label="Correo electrónico"
          type="email"
          placeholder="Ej: contacto@proveedor.com"
          value={form.email}
          onChange={handleChange}
        />

        <div className="mb-4">
          <label
            htmlFor="direccion"
            className="mb-1 block text-sm font-medium text-gray-700"
          >
            Dirección
          </label>
          <textarea
            id="direccion"
            name="direccion"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ej: Col. Centro, Tegucigalpa..."
            value={form.direccion}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                direccion: e.target.value,
              }))
            }
            rows={3}
          />
        </div>

        <div className="mb-4 grid gap-4 md:grid-cols-2">
          <div>
            <label
              htmlFor="estado"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Estado
            </label>
            <select
              id="estado"
              name="estado"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.estado}
              onChange={handleChange}
            >
              {ESTADOS.map((estado) => (
                <option key={estado} value={estado}>
                  {estado}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="tipo"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Tipo
            </label>
            <select
              id="tipo"
              name="tipo"
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.tipo}
              onChange={handleChange}
            >
              {TIPOS.map((tipo) => (
                <option key={tipo} value={tipo}>
                  {tipo}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {estaEditando ? 'Guardar cambios' : 'Registrar proveedor'}
          </button>

          {estaEditando && (
            <button
              type="button"
              onClick={onCancelarEdicion}
              className="rounded-md bg-gray-200 px-4 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400"
            >
              Cancelar edición
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

export default ProveedorForm

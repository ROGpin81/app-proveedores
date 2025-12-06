import { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import type {
  Proveedor,
  ProveedorFormulario,
} from '../types/proveedor'

const STORAGE_KEY = 'app-proveedores-data'

function validarProveedor(datos: ProveedorFormulario): string[] {
  const errores: string[] = []

  if (!datos.nombre.trim()) {
    errores.push('El nombre es obligatorio.')
  }

  if (!datos.contacto.trim()) {
    errores.push('El nombre de contacto es obligatorio.')
  }

  if (!datos.telefono.trim()) {
    errores.push('El teléfono es obligatorio.')
  } else if (!/^[0-9]{8,15}$/.test(datos.telefono.trim())) {
    errores.push('El teléfono debe contener entre 8 y 15 dígitos numéricos.')
  }

  if (!datos.email.trim()) {
    errores.push('El correo electrónico es obligatorio.')
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.email.trim())) {
    errores.push('El correo electrónico no tiene un formato válido.')
  }

  if (!datos.direccion.trim()) {
    errores.push('La dirección es obligatoria.')
  }

  if (!datos.estado) {
    errores.push('Debe seleccionar el estado del proveedor.')
  }

  if (!datos.tipo) {
    errores.push('Debe seleccionar el tipo de proveedor.')
  }

  return errores
}

function generarId(): string {
  if ('crypto' in window && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return Date.now().toString()
}

export function useProveedores() {
  //Cargamos desde Local Storage solo UNA vez (función inicial de useState)
  const [proveedores, setProveedores] = useState<Proveedor[]>(() => {
    if (typeof window === 'undefined') return []

    try {
      const data = localStorage.getItem(STORAGE_KEY)
      if (!data) return []

      const parsed = JSON.parse(data) as unknown
      if (Array.isArray(parsed)) {
        return parsed as Proveedor[]
      }
      return []
    } catch (error) {
      console.error('Error al leer proveedores desde Local Storage', error)
      return []
    }
  })

  const [proveedorSeleccionado, setProveedorSeleccionado] =
    useState<Proveedor | null>(null)

  //Guardamos en Local Storage cada vez que cambie la lista
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(proveedores))
    } catch (error) {
      console.error('Error al guardar proveedores en Local Storage', error)
    }
  }, [proveedores])

  const guardarProveedor = (datos: ProveedorFormulario) => {
    const errores = validarProveedor(datos)

    if (errores.length > 0) {
      Swal.fire({
        icon: 'error',
        title: 'Datos inválidos',
        html: errores.join('<br />'),
      })
      return
    }

    if (proveedorSeleccionado) {
      // UPDATE
      const proveedoresActualizados = proveedores.map((proveedor) =>
        proveedor.id === proveedorSeleccionado.id
          ? {
              ...proveedor,
              ...datos,
            }
          : proveedor,
      )

      setProveedores(proveedoresActualizados)
      setProveedorSeleccionado(null)

      Swal.fire({
        icon: 'success',
        title: 'Proveedor actualizado',
        text: 'Los datos del proveedor se actualizaron correctamente.',
      })
    } else {
      // CREATE
      const nuevoProveedor: Proveedor = {
        id: generarId(),
        creadoEn: new Date().toISOString(),
        ...datos,
      }

      setProveedores((prev) => [...prev, nuevoProveedor])

      Swal.fire({
        icon: 'success',
        title: 'Proveedor creado',
        text: 'El proveedor se registró correctamente.',
      })
    }
  }

  const iniciarEdicion = (id: string) => {
    const proveedor = proveedores.find((p) => p.id === id)
    if (!proveedor) return

    setProveedorSeleccionado(proveedor)
  }

  const cancelarEdicion = () => {
    setProveedorSeleccionado(null)
  }

  const eliminarProveedor = (id: string) => {
    const proveedor = proveedores.find((p) => p.id === id)
    if (!proveedor) return

    Swal.fire({
      icon: 'warning',
      title: '¿Eliminar proveedor?',
      text: `¿Seguro que deseas eliminar al proveedor "${proveedor.nombre}"?`,
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        const listaFiltrada = proveedores.filter((p) => p.id !== id)
        setProveedores(listaFiltrada)

        setProveedorSeleccionado((actual) =>
          actual && actual.id === id ? null : actual,
        )

        Swal.fire({
          icon: 'success',
          title: 'Proveedor eliminado',
          text: 'El proveedor se eliminó correctamente.',
        })
      }
    })
  }

  return {
    proveedores,
    proveedorSeleccionado,
    guardarProveedor,
    iniciarEdicion,
    cancelarEdicion,
    eliminarProveedor,
  }
}

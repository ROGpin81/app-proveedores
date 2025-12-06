export type EstadoProveedor = 'ACTIVO' | 'INACTIVO'
export type TipoProveedor = 'NACIONAL' | 'INTERNACIONAL'

export interface Proveedor {
  id: string
  nombre: string
  contacto: string
  telefono: string
  email: string
  direccion: string
  estado: EstadoProveedor
  tipo: TipoProveedor
  creadoEn: string 
}

export type ProveedorFormulario = Omit<Proveedor, 'id' | 'creadoEn'>

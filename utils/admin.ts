// Correos con acceso al panel de administración.
// OJO: esto solo oculta/muestra el panel en el navegador. La protección real
// de los datos depende de las políticas RLS en Supabase.
export const ADMIN_EMAILS = ['kimezu.co@gmail.com'];

export const isAdminEmail = (email?: string | null): boolean =>
  !!email && ADMIN_EMAILS.includes(email.toLowerCase());

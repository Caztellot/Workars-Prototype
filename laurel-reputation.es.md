# Laurel — concepto de reputación y experiencias laborales

**Idioma:** [English](laurel-reputation.md) · [Español](laurel-reputation.es.md) · [Português](laurel-reputation.pt.md)

**Estado:** Borrador interno de planificación para el prototipo Workars. No es un servicio activo, política legal ni asesoría. No hay envíos, verificaciones, moderación ni registros públicos activos.

## Propósito y límites

Laurel es el muro compartido propuesto dentro de cada perfil de Workars, no un perfil ni una cuenta independiente. Industries y Portfolios conducen al mismo perfil de Workars; cada comentario o reseña en su muro es un **Laurel**, vinculado cuando sea posible a una experiencia laboral. Laurel puede describir experiencias con trabajadores, empleadores y empresas. No es un sistema de veredictos ni sustituye los canales legales, regulatorios, laborales o de seguridad. Un informe no debe generar automáticamente una puntuación, recomendación de contratación u otra decisión importante.

Laurel está previsto como producto de Workars. Aura Trust también está previsto para Workars y posibles proyectos futuros de su grupo. La implementación y la estructura de propiedad son conceptos sin confirmar, no hechos corporativos establecidos.

## Un informe no es una prueba

Mantén estos estados diferenciados tanto en la interfaz como en las operaciones:

- **Miniperfil sin reclamar:** página de un sujeto creada a partir de un informe. Solo indica que se envió un informe; no confirma que el sujeto exista, esté correctamente identificado o haya hecho lo que afirma el informe.
- **Identidad de quien contribuye verificada:** si alguna vez se implementa, podría describir una verificación limitada de la identidad o la cuenta de quien contribuye. No demuestra que su relato de los hechos sea preciso.
- **Relato en primera persona:** relato de una interacción por parte de quien contribuye. Atribúyelo como informe, no como hecho establecido de forma independiente.
- **Opinión:** punto de vista o interpretación claramente etiquetados, no una conclusión factual.
- **Alegación:** afirmación específica que sigue sin comprobarse salvo que se respalde y revise. No la etiquetes como hecho demostrado.
- **Evidencia corroborada:** conclusión de alcance limitado que identifica los materiales que la respaldan, el método, quien revisó, la fecha y las limitaciones. No debe generalizarse como veredicto sobre una persona.
- **Perfil de sujeto verificado:** comprobación limitada de una identidad declarada o de una afirmación sobre control de cuenta. No confirma la veracidad de los informes sobre ese sujeto.

No se define una puntuación agregada de Laurel. No envíes informes de Laurel a Aura Trust Points (ATP) ni trates una conclusión de contenido de Veritas Core como un juicio automático sobre un trabajador o una empresa.

## Participación y respuesta

El concepto solicitado permitiría participar con un seudónimo público solo después de una verificación de identidad. Esto no está implementado. Si se considera en el futuro, no debe describirse el seudónimo público como anonimato absoluto: el diseño necesita minimización de datos, controles de acceso, límites de conservación, seguridad y una explicación clara de las solicitudes legales y excepciones de seguridad.

Según la regla solicitada para las respuestas dentro de Laurel, un sujeto solo podría responder mediante un perfil de sujeto cuya verificación tenga un alcance claramente definido. Esa regla no debe convertir la cuenta verificada en la única vía para plantear un problema. Las personas necesitan canales separados para solicitar correcciones, denunciar una identidad equivocada, plantear problemas de privacidad o seguridad y apelar decisiones de moderación, incluso cuando el miniperfil no está reclamado.

La verificación confirma únicamente la afirmación exacta y el método declarados. No demuestra que alguien sea honesto, que un suceso haya ocurrido tal como se describe ni que un informe tenga validez jurídica.

## Gestión de evidencias y moderación

Antes de aceptar informes reales, un servicio futuro necesita:

- indicaciones claras sobre fechas, contexto de la relación y conocimiento directo, sin solicitar datos sensibles innecesarios;
- comprobaciones de permiso y seguridad para los materiales de respaldo, con supresión de identificadores privados e información confidencial;
- revisión humana, controles de conflictos de interés, decisiones justificadas, aviso cuando sea seguro, correcciones y apelaciones;
- procesos para identidad equivocada, acoso, represalias, violaciones de privacidad, material ilegal y amenazas creíbles;
- un calendario de conservación y reglas claras para limitar, corregir o eliminar contenido y registros.

No prometas que un informe nunca podrá eliminarse ni que quien contribuye está libre de consecuencias legales. No conviertas los registros públicos en permanentes de forma predeterminada. Se requiere revisión jurídica y de seguridad por profesionales calificados en las jurisdicciones correspondientes antes de cualquier lanzamiento.

## Relación con Veritas Core y Aura Trust

Veritas Core se ocupa de la revisión de evidencias sobre contenido; Aura Trust, del contexto de las relaciones y experiencias laborales. Cualquier intercambio futuro requeriría autorización específica, propósito limitado, atribución de la fuente y limitaciones visibles. Una conclusión de Veritas sobre un documento o elemento multimedia no debe convertirse en un juicio automático sobre la reputación de la persona o empresa mencionada. Actualmente Laurel no tiene conexión técnica con ninguno de esos sistemas ni calcula ATP.

## Límites del prototipo estático

`profile.html` tiene un selector local con presets ficticios elegidos explícitamente para hombre, mujer, persona no binaria, institución/entidad y neutral/no especificado. El tipo de identidad de muestra nunca se infiere por el nombre o la apariencia. El contador mostrado equivale al número de Laureles ficticios fijos; la distribución y las hojas decorativas reflejan sus etiquetas ficticias positivas, neutrales o negativas. Es solo una demostración visual: no se calculan puntuaciones, umbrales ni ATP. `laurel.html` y el perfil contienen únicamente ejemplos inventados. No hay verificaciones de identidad, cuentas, formularios de informes o respuestas, mecanismo de envíos anónimos, registro público permanente, verificación de evidencias, equipo de moderación, canal de apelación ni protecciones de producción. No ingreses nombres reales, alegaciones, datos de contacto, documentos de identidad ni registros laborales.

## Decisiones pendientes

1. Definir el modelo legal, de privacidad, seguridad y moderación antes de recopilar cualquier informe.
2. Resolver cómo funcionan las correcciones, la identidad equivocada, las apelaciones y las eliminaciones legalmente exigidas en perfiles sin reclamar.
3. Determinar si la atribución pública con seudónimo es viable sin prometer anonimato.
4. Mantener Laurel y Aura Trust fuera de las herramientas FOSS de C-12 y conservarlos como productos de C-12. Definir por separado los términos de uso y licencia; este prototipo no elige licencia ni derechos de uso exclusivo.
5. Decidir si el tipo de representación del perfil es opcional, elegido por el usuario y minimizado en un servicio real; no infieras género ni identidad por la apariencia o el nombre.

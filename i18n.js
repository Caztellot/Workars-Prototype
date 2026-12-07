(() => {
  const entries = {
    "Industries": ["Industrias", "Indústrias"],
    "Portfolios": ["Portafolios", "Portfólios"],
    "Tell us a little about yourself and how you would like to collaborate. We will review every message and reply by email if there is a fit.": ["Cuéntanos un poco sobre ti y cómo te gustaría colaborar. Revisaremos cada mensaje y te responderemos por correo si hay afinidad.", "Conte um pouco sobre você e como gostaria de colaborar. Vamos analisar cada mensagem e responder por e-mail se houver afinidade."],
    "Full name": ["Nombre completo", "Nome completo"],
    "City and country (optional)": ["Ciudad y país (opcional)", "Cidade e país (opcional)"],
    "Area of interest": ["Área de interés", "Área de interesse"],
    "Choose an area": ["Elige un área", "Escolha uma área"],
    "Engineering": ["Ingeniería", "Engenharia"],
    "Design": ["Diseño", "Design"],
    "Product": ["Producto", "Produto"],
    "Marketing and content": ["Marketing y contenido", "Marketing e conteúdo"],
    "Sales and partnerships": ["Ventas y alianzas", "Vendas e parcerias"],
    "Operations": ["Operaciones", "Operações"],
    "Legal and compliance": ["Legal y cumplimiento", "Jurídico e conformidade"],
    "Community and support": ["Comunidad y soporte", "Comunidade e suporte"],
    "Other": ["Otra", "Outra"],
    "Availability": ["Disponibilidad", "Disponibilidade"],
    "Choose your availability": ["Elige tu disponibilidad", "Escolha sua disponibilidade"],
    "Full-time": ["Tiempo completo", "Tempo integral"],
    "Part-time": ["Medio tiempo", "Meio período"],
    "Freelance or project-based": ["Freelance o por proyecto", "Freelance ou por projeto"],
    "Volunteer or advisor": ["Voluntariado o asesoría", "Voluntário ou consultor"],
    "Portfolio, LinkedIn or website (optional)": ["Portafolio, LinkedIn o sitio web (opcional)", "Portfólio, LinkedIn ou site (opcional)"],
    "How would you like to collaborate?": ["¿Cómo te gustaría colaborar?", "Como você gostaria de colaborar?"],
    "I agree that Workars may store this information to review my interest and contact me by email. (You can cancel it at any time).": ["Acepto que Workars guarde esta información para revisar mi interés y contactarme por correo. (Puedes cancelarlo en cualquier momento).", "Aceito que a Workars armazene estas informações para analisar meu interesse e entrar em contato por e-mail. (Você pode cancelar a qualquer momento)."],
    "Send": ["Enviar", "Enviar"],
    "Please fill in the required fields.": ["Completa los campos obligatorios.", "Preencha os campos obrigatórios."],
    "Please enter a valid link starting with https://": ["Escribe un enlace válido que empiece con https://", "Digite um link válido que comece com https://"],
    "Thank you! We received your message.": ["¡Gracias! Recibimos tu mensaje.", "Obrigado! Recebemos sua mensagem."],
    "Collaborator form": ["Formulario de colaboradores", "Formulário de colaboradores"],
    "The Work with us form on the product overview page collects your name, email, optional city and link, area of interest, availability, and message. It is stored in the same Cloudflare D1 database, used only to review your interest and reply, and is not sold or shared. To have it deleted, write to helloworld@workars.com.": ["El formulario Trabaja con nosotros de la página de Resumen del producto recopila tu nombre, correo, ciudad y enlace opcionales, área de interés, disponibilidad y mensaje. Se guarda en la misma base de datos D1 de Cloudflare, solo se usa para revisar tu interés y responderte, y no se vende ni se comparte. Para que lo borremos, escribe a helloworld@workars.com.", "O formulário Trabalhe conosco da página de visão geral do produto coleta seu nome, e-mail, cidade e link opcionais, área de interesse, disponibilidade e mensagem. Ele fica armazenado no mesmo banco de dados D1 da Cloudflare, é usado apenas para analisar seu interesse e responder, e não é vendido nem compartilhado. Para excluí-lo, escreva para helloworld@workars.com."],
    "A future service should provide clear privacy controls and a way to challenge inaccurate information, request correction, and raise a privacy concern. For now, write to helloworld@workars.com to be removed from the waitlist or to raise a privacy concern.": ["Un servicio futuro debería ofrecer controles de privacidad claros y una forma de impugnar información inexacta, pedir correcciones y plantear inquietudes de privacidad. Por ahora, escribe a helloworld@workars.com para salir de la lista de espera o plantear una inquietud de privacidad.", "Um serviço futuro deve oferecer controles de privacidade claros e uma forma de contestar informações incorretas, pedir correções e levantar preocupações de privacidade. Por enquanto, escreva para helloworld@workars.com para sair da lista de espera ou levantar uma preocupação de privacidade."],
    "Apart from the waitlist email and the background estimate described above, Workars.com is a static concept. It has no account system, analytics, or active collection of portfolio, review, identity, or employment data. Do not enter other personal or confidential information into the prototype.": ["Aparte del correo de la lista de espera y de la estimación del fondo descritos arriba, Workars.com es un concepto estático. No tiene sistema de cuentas, analítica ni recopilación activa de datos de portafolios, opiniones, identidad o empleo. No ingreses otra información personal o confidencial en el prototipo.", "Além do e-mail da lista de espera e da estimativa do fundo descritos acima, a Workars.com é um conceito estático. Não há sistema de contas, análises nem coleta ativa de dados de portfólio, avaliações, identidade ou emprego. Não insira outras informações pessoais ou confidenciais no protótipo."],
    "Location, time zone, and cookies": ["Ubicación, zona horaria y cookies", "Localização, fuso horário e cookies"],
    "The page background adapts to an estimate of the weather and air quality where you are. When you open the site, we ask your browser for your location. If you decline, it does not answer, or it fails, we estimate an approximate location from your browser's time zone, using a table of representative cities included in the page (no external service is used to locate you). The rounded coordinates (about 10 km) are then sent to Open-Meteo to get weather and air quality data, and Open-Meteo, like any web service, receives the technical connection data of your browser, including your IP address. Workars does not store your coordinates or keep a location history.": [
      "El fondo de la página se adapta a una estimación del clima y la calidad del aire donde estás. Al abrir el sitio, pedimos tu ubicación al navegador. Si la rechazas, no responde o falla, estimamos una ubicación aproximada a partir de la zona horaria de tu navegador, con una tabla de ciudades representativas incluida en la página (no se usa ningún servicio externo para ubicarte). Las coordenadas redondeadas (unos 10 km) se envían luego a Open-Meteo para obtener datos de clima y calidad del aire, y Open-Meteo, como cualquier servicio web, recibe los datos técnicos de conexión de tu navegador, incluida tu dirección IP. Workars no guarda tus coordenadas ni conserva un historial de ubicación.",
      "O fundo da página se adapta a uma estimativa do clima e da qualidade do ar onde você está. Ao abrir o site, pedimos sua localização ao navegador. Se você recusar, não responder ou falhar, estimamos uma localização aproximada pelo fuso horário do seu navegador, usando uma tabela de cidades representativas incluída na página (nenhum serviço externo é usado para localizá-lo). As coordenadas arredondadas (cerca de 10 km) são então enviadas ao Open-Meteo para obter dados de clima e qualidade do ar, e o Open-Meteo, como qualquer serviço web, recebe os dados técnicos de conexão do seu navegador, incluindo seu endereço IP. A Workars não armazena suas coordenadas nem mantém histórico de localização."
    ],
    "You can choose “Accept all” or “Only necessary”. With “Only necessary”, we keep only your language and this choice for the current session. With “Accept all”, we also save on your device your choice and the last estimated weather and air quality (not your location) for up to 30 minutes. You can change your choice at any time with “Cookie and location preferences” at the bottom of each page. If no estimate is possible, the background stays a neutral Workars color. This is a demonstration, not legal advice, and the third-party services have their own policies.": [
      "Puedes elegir “Aceptar todas” o “Solo necesarias”. Con “Solo necesarias”, conservamos únicamente tu idioma y esta elección durante la sesión actual. Con “Aceptar todas”, guardamos además en tu dispositivo tu elección y el último clima y calidad del aire estimados (no tu ubicación) hasta por 30 minutos. Puedes cambiar tu elección en cualquier momento con “Preferencias de cookies y ubicación” al final de cada página. Si no es posible estimar, el fondo queda en un color neutro de Workars. Es una demostración, no asesoría jurídica, y los servicios de terceros tienen sus propias políticas.",
      "Você pode escolher “Aceitar todos” ou “Somente necessários”. Com “Somente necessários”, mantemos apenas seu idioma e esta escolha durante a sessão atual. Com “Aceitar todos”, também salvamos no seu dispositivo sua escolha e o último clima e qualidade do ar estimados (não sua localização) por até 30 minutos. Você pode mudar sua escolha a qualquer momento em “Preferências de cookies e localização” no final de cada página. Se não for possível estimar, o fundo fica em uma cor neutra da Workars. Isto é uma demonstração, não aconselhamento jurídico, e os serviços de terceiros têm suas próprias políticas."
    ],
    "Concept prototype. No accounts, live opportunities, or verified profiles yet. The waitlist only collects an email address.": ["Prototipo conceptual. Aún no hay cuentas, oportunidades activas ni perfiles verificados. La lista de espera solo recopila un correo electrónico.", "Protótipo conceitual. Ainda não há contas, oportunidades ativas ou perfis verificados. A lista de espera coleta apenas um endereço de e-mail."],
    "Waitlist": ["Lista de espera", "Lista de espera"],
    "Be the first to know when Workars opens.": ["Entérate primero cuando Workars abra.", "Saiba primeiro quando a Workars abrir."],
    "Leave your email and tell us whether you are looking for work or hiring. We will only use it to tell you about Workars.": ["Déjanos tu correo y dinos si buscas trabajo o estás contratando. Solo lo usaremos para avisarte sobre Workars.", "Deixe seu e-mail e diga se procura trabalho ou está contratando. Vamos usá-lo apenas para avisar você sobre a Workars."],
    "Email": ["Correo electrónico", "E-mail"],
    "you@example.com": ["tu@ejemplo.com", "voce@exemplo.com"],
    "I am": ["Soy", "Eu sou"],
    "Employee or Worker": ["Empleado o Trabajador", "Funcionário ou Trabalhador"],
    "Employer or Client": ["Empleador o Cliente", "Empregador ou Cliente"],
    "Collaborator at Workars": ["Colaborador en Workars", "Colaborador na Workars"],
    "I agree to receive emails about Workars. (You can cancel it at any time).": ["Acepto recibir correos sobre Workars. (Puedes cancelarlo en cualquier momento).", "Aceito receber e-mails sobre a Workars. (Você pode cancelar a qualquer momento)."],
    "Join the waitlist": ["Unirme a la lista", "Entrar na lista"],
    "Sending…": ["Enviando…", "Enviando…"],
    "You're on the list. Thank you!": ["¡Ya estás en la lista. Gracias!", "Você está na lista. Obrigado!"],
    "Please enter a valid email address.": ["Escribe un correo válido.", "Digite um e-mail válido."],
    "Please check the consent box.": ["Marca la casilla de consentimiento.", "Marque a caixa de consentimento."],
    "Something went wrong. Please try again.": ["Algo salió mal. Inténtalo de nuevo.", "Algo deu errado. Tente novamente."],
    "Waitlist emails": ["Correos de la lista de espera", "E-mails da lista de espera"],
    "The waitlist on the home page collects only an email address, your role (employee or worker, employer or client, or collaborator at Workars), your language, and the date you joined. It is stored in a Cloudflare D1 database and used only to tell you about Workars. It is not sold or shared. To be removed, write to helloworld@workars.com.": ["La lista de espera de la página de inicio solo recopila un correo electrónico, tu perfil (empleado o trabajador, empleador o cliente, o colaborador en Workars), tu idioma y la fecha de registro. Se guarda en una base de datos D1 de Cloudflare y solo se usa para avisarte sobre Workars. No se vende ni se comparte. Para darte de baja, escribe a helloworld@workars.com.", "A lista de espera da página inicial coleta apenas um endereço de e-mail, seu perfil (funcionário ou trabalhador, empregador ou cliente, ou colaborador na Workars), seu idioma e a data de inscrição. Ela fica armazenada em um banco de dados D1 da Cloudflare e é usada apenas para avisar você sobre a Workars. Não é vendida nem compartilhada. Para ser removido(a), escreva para helloworld@workars.com."],
    "Workars.com product overview": ["Resumen del producto Workars.com", "Visão geral do produto Workars.com"],
    "Language: English · Español · Português": ["Idioma: English · Español · Português", "Idioma: English · Español · Português"],
    "Concept": ["Concepto", "Conceito"],
    "Workars.com is a proposed work-discovery experience organized around two principal areas: Industries for discovering opportunities, and Portfolios for showing project-based work evidence inside worker profiles. Portfolios are available in concept to workers in every industry; creative work is not a separate product path.": ["Workars.com es una experiencia propuesta para descubrir trabajo, organizada en dos áreas principales: Industrias, para encontrar oportunidades, y Portafolios, para mostrar evidencias de trabajo por proyecto dentro de los perfiles. En el concepto, Portafolios está disponible para trabajadores de todos los sectores; el trabajo creativo no tiene una ruta de producto separada.", "Workars.com é uma experiência proposta para descobrir trabalho, organizada em duas áreas principais: Indústrias, para encontrar oportunidades, e Portfólios, para mostrar evidências de trabalho por projeto dentro dos perfis. No conceito, Portfólios está disponível para trabalhadores de todas as áreas; o trabalho criativo não tem uma rota de produto separada."],
    "The concept places Workars.com beneath an unnamed parent company. This is a strategic idea only; no incorporation, ownership, or legal relationship is claimed.": ["El concepto sitúa Workars.com bajo una empresa matriz sin nombre. Es solo una idea estratégica; no se afirma que exista constitución, propiedad ni relación jurídica.", "O conceito posiciona a Workars.com sob uma empresa matriz sem nome. Trata-se apenas de uma ideia estratégica; não se afirma que exista constituição, propriedade ou vínculo jurídico."],
    "Laurel community reputation": ["Reputación comunitaria de Laurel", "Reputação comunitária do Laurel"],
    "Laurel is the proposed shared wall inside each Workars profile, not a separate profile or account. Industries and Portfolios are discovery paths to the same Workars profile; every comment or review in its Laurel wall is a Laurel. A Laurel could refer to a worker, employer, or business. An unclaimed mini-profile would not establish that its subject exists or is correctly identified. Public participation under a pseudonym would be a design goal only after a real identity check and privacy/security review—not a feature or anonymity guarantee in this prototype.": ["Laurel es el muro compartido propuesto dentro de cada perfil de Workars, no un perfil ni una cuenta aparte. Industrias y Portafolios son rutas para descubrir el mismo perfil de Workars; cada comentario o reseña en su muro Laurel es un Laurel. Un Laurel podría referirse a un trabajador, empleador o negocio. Un miniperfil sin reclamar no demostraría que su sujeto existe ni que esté correctamente identificado. La participación pública con seudónimo sería únicamente un objetivo de diseño, sujeto a verificación de identidad real y revisión de privacidad y seguridad; no es una función ni una garantía de anonimato de este prototipo.", "Laurel é o mural compartilhado proposto dentro de cada perfil da Workars, não um perfil ou uma conta separada. Indústrias e Portfólios são caminhos para descobrir o mesmo perfil da Workars; cada comentário ou avaliação no seu mural Laurel é um Laurel. Um Laurel poderia se referir a um trabalhador, empregador ou negócio. Um miniperfil não reivindicado não provaria que o sujeito existe ou está corretamente identificado. A participação pública sob pseudônimo seria apenas um objetivo de projeto, sujeito à verificação de identidade real e à análise de privacidade e segurança; não é um recurso nem uma garantia de anonimato deste protótipo."],
    "Laurel must distinguish first-person experience, opinion, allegation, and independently corroborated evidence. Verifying a contributor or a subject account does not verify a report's truth. Under the requested model, only a subject using a verified account could post a response in Laurel; that restriction must not remove separate routes to request correction, report mistaken identity, appeal moderation, or address illegal or privacy-sensitive content. No numeric Laurel score or automatic consequence is proposed.": ["Laurel debe distinguir relatos en primera persona, opiniones, alegaciones y evidencias corroboradas de forma independiente. Verificar a quien contribuye o una cuenta de sujeto no verifica que un informe sea cierto. Según el modelo solicitado, solo un sujeto que use una cuenta verificada podría responder dentro de Laurel; esta restricción no debe eliminar vías separadas para solicitar correcciones, denunciar una identidad equivocada, apelar una decisión de moderación o abordar contenido ilegal o sensible para la privacidad. No se propone ninguna puntuación numérica de Laurel ni consecuencia automática.", "Laurel deve distinguir relatos em primeira pessoa, opiniões, alegações e evidências corroboradas de forma independente. Verificar quem contribui ou uma conta de sujeito não verifica se uma denúncia é verdadeira. Segundo o modelo solicitado, somente um sujeito com uma conta verificada poderia responder dentro do Laurel; essa restrição não deve eliminar canais separados para solicitar correções, denunciar identidade equivocada, recorrer de uma decisão de moderação ou tratar conteúdo ilegal ou sensível à privacidade. Não se propõe nenhuma pontuação numérica de Laurel nem consequência automática."],
    "The profile demo offers a local selector for explicit fictional types: man, woman, non-binary, institution/entity, and neutral/not specified. The sample type is chosen for the preset, never inferred from name or appearance. Its hanging Laurel count and sentiment ornament reflect only the number and labels of fixed fictional entries; they are not a score, have no approved thresholds, and do not calculate Aura Trust Points (ATP). The static prototype has no accounts, identity verification, report submission, protected anonymity, persistent public record, response workflow, or moderation and appeals operation. See Laurel reputation concept, plus the community, moderation, appeals, privacy, terms, and verification planning drafts.": ["La demostración del perfil ofrece un selector local de tipos ficticios explícitos: hombre, mujer, persona no binaria, institución/entidad y neutral/no especificado. El tipo de ejemplo se elige para cada preset; nunca se infiere por el nombre o la apariencia. El contador colgante de Laureles y el adorno de opiniones solo reflejan el número y las etiquetas de las entradas ficticias fijas; no son una puntuación, no tienen umbrales aprobados ni calculan Aura Trust Points (ATP). El prototipo estático no tiene cuentas, verificación de identidad, envío de informes, anonimato protegido, registro público persistente, flujo de respuestas ni operaciones de moderación o apelación. Consulta el concepto de reputación de Laurel y los borradores de comunidad, moderación, apelaciones, privacidad, términos y verificación.", "A demonstração do perfil oferece um seletor local de tipos fictícios explícitos: homem, mulher, pessoa não binária, instituição/entidade e neutro/não especificado. O tipo do exemplo é escolhido para cada perfil predefinido, nunca inferido pelo nome ou pela aparência. O contador suspenso de Laureles e o adorno de opiniões refletem apenas o número e os rótulos das entradas fictícias fixas; não são uma pontuação, não têm limites aprovados e não calculam Aura Trust Points (ATP). O protótipo estático não tem contas, verificação de identidade, envio de denúncias, anonimato protegido, registro público persistente, fluxo de respostas nem operações de moderação ou recurso. Consulte o conceito de reputação do Laurel e os rascunhos de comunidade, moderação, recursos, privacidade, termos e verificação."],
    "C-12 mission and licensing tension": ["Misión de C-12 y límites de licencias", "Missão da C-12 e limites de licenciamento"],
    "The requested mission for C-12 is to create and provide Local-First Free and Open Source Software (FOSS) that benefits workers and businesses. The current direction keeps Laurel and Aura Trust outside the FOSS tools while retaining them as C-12 products; it does not automatically classify Veritas Core as FOSS. No license, specific usage rights, ownership transfer, or legal structure is selected by this prototype; this product boundary alone does not establish exclusive use rights.": ["La misión solicitada para C-12 es crear y ofrecer software Local-First Free and Open Source Software (FOSS) que beneficie a trabajadores y empresas. La dirección actual mantiene Laurel y Aura Trust fuera de las herramientas FOSS, aunque siguen siendo productos de C-12; no clasifica automáticamente a Veritas Core como FOSS. Este prototipo no elige una licencia, derechos de uso específicos, transferencia de propiedad ni estructura legal; este límite de producto, por sí solo, no establece derechos de uso exclusivo.", "A missão solicitada para a C-12 é criar e oferecer software Local-First Free and Open Source Software (FOSS) que beneficie trabalhadores e empresas. A direção atual mantém Laurel e Aura Trust fora das ferramentas FOSS, embora continuem sendo produtos da C-12; isso não classifica automaticamente Veritas Core como FOSS. Este protótipo não escolhe licença, direitos de uso específicos, transferência de propriedade ou estrutura jurídica; esse limite de produto, por si só, não estabelece direitos de uso exclusivo."],
    "Aura is the short public name for the proposed Aura Trust work-context tool. Use the full name in direct links, documentation, and the profile information panel. ATP is a proposed way to summarize checkable evidence tied to work and experience, but its criteria, formula, weights, and point values are not defined or implemented. No score is approved; the sample profile intentionally shows none.": ["Aura es el nombre corto de la herramienta propuesta Aura Trust, relacionada con el contexto laboral. Usa el nombre completo en los enlaces directos, la documentación y el panel informativo del perfil. ATP es una propuesta para resumir evidencias verificables relacionadas con el trabajo y la experiencia, pero sus criterios, fórmula, ponderaciones y valores no están definidos ni implementados. No hay puntuación aprobada; el perfil de muestra no muestra ninguna.", "Aura é o nome curto da ferramenta proposta Aura Trust, relacionada ao contexto de trabalho. Use o nome completo nos links diretos, na documentação e no painel informativo do perfil. ATP é uma proposta para resumir evidências verificáveis relacionadas ao trabalho e à experiência, mas seus critérios, fórmula, pesos e valores não estão definidos nem implementados. Não há pontuação aprovada; o perfil de exemplo não mostra nenhuma."],
    "Veritas Core is a separate content-evidence review concept. Existing local backend records can store a claim, source reference, human-entered finding, reviewer notes, and limitations. It does not automatically consult sources, and the reviewed source says it does not use AI. No technical connection sends its reports to Aura Trust. Any future, authorized project-level reference must not become an automatic judgment about a worker or change their reputation.": ["Veritas Core es un concepto separado de revisión de evidencias de contenido. Los registros del backend local existente pueden guardar una afirmación, una referencia a la fuente, una conclusión ingresada por una persona, notas del revisor y limitaciones. No consulta fuentes automáticamente y la fuente revisada indica que no usa IA. No hay conexión técnica que envíe informes a Aura Trust. Cualquier referencia futura a nivel de proyecto, si se autoriza, no debe convertirse en un juicio automático sobre un trabajador ni modificar su reputación.", "Veritas Core é um conceito separado de análise de evidências de conteúdo. Os registros do backend local existente podem armazenar uma alegação, referência à fonte, conclusão inserida por uma pessoa, anotações do revisor e limitações. Ele não consulta fontes automaticamente e a fonte analisada informa que não usa IA. Não existe conexão técnica que envie relatórios ao Aura Trust. Qualquer referência futura em nível de projeto, se autorizada, não deve se tornar um julgamento automático sobre um trabalhador nem alterar sua reputação."],
    "Requested product relationship": ["Relación de productos solicitada", "Relação de produtos solicitada"],
    "This prototype records the requested concept of Workars offering Aura Trust, Veritas Core, and Laurel under C-12 as a proposed subsidiary/owner. This is not a confirmed corporate or legal structure. Earlier source materials describe a different product arrangement; resolve that conflict before representing subsidiary status, legal ownership, or integration as fact. See Aura Trust documentation.": ["Este prototipo registra el concepto solicitado de Workars como proveedora de Aura Trust, Veritas Core y Laurel bajo C-12 como titular subsidiaria propuesta. No se trata de una estructura corporativa o jurídica confirmada. Materiales anteriores describen una organización distinta; resuelve esa contradicción antes de presentar la condición de subsidiaria, la propiedad legal o una integración como hechos. Consulta la documentación de Aura Trust.", "Este protótipo registra o conceito solicitado da Workars como provedora de Aura Trust, Veritas Core e Laurel sob a C-12 como titular subsidiária proposta. Isso não é uma estrutura corporativa ou jurídica confirmada. Materiais anteriores descrevem uma organização diferente; resolva essa contradição antes de apresentar a condição de subsidiária, a propriedade legal ou uma integração como fatos. Consulte a documentação do Aura Trust."],
    "Portfolio wall": ["Muro de portafolio", "Mural de portfólio"],
    "A worker's profile can present one portfolio item per job or project. Each item can include evidence the worker is authorized to share, the worker's role, a date or period, and optional comments and client/employer feedback connected to that work. Those comments and reviews are displayed together as the profile's shared Laurel wall. The sample profile and selector presets are fictional; uploads, comments, and reviews are not active features.": ["El perfil de un trabajador puede presentar un elemento de portafolio por empleo o proyecto. Cada elemento puede incluir evidencias que el trabajador está autorizado a compartir, su función, una fecha o periodo y comentarios opcionales y opiniones del cliente o empleador relacionadas con ese trabajo. Esos comentarios y reseñas aparecen juntos en el muro Laurel compartido del perfil. El perfil de muestra y los presets del selector son ficticios; no hay cargas, comentarios ni reseñas activos.", "O perfil de um trabalhador pode apresentar um item de portfólio para cada emprego ou projeto. Cada item pode incluir evidências que o trabalhador esteja autorizado a compartilhar, sua função, uma data ou período e comentários opcionais e avaliações de clientes ou empregadores relacionadas ao trabalho. Esses comentários e avaliações aparecem juntos no mural Laurel compartilhado do perfil. O perfil de exemplo e os perfis predefinidos do seletor são fictícios; não há envios, comentários ou avaliações ativos."],
    "Industries and safeguards": ["Industrias y protecciones", "Indústrias e proteções"],
    "Industry categories share the same Workars experience, while category requirements and safeguards differ. Higher-risk or regulated work must not be opened without jurisdiction-specific legal, safety, and operational review.": ["Las categorías de sectores comparten la experiencia Workars, pero sus requisitos y protecciones varían. No se deben abrir trabajos de mayor riesgo o regulados sin revisión legal, de seguridad y operativa específica para cada jurisdicción.", "As categorias de áreas compartilham a experiência Workars, mas seus requisitos e proteções variam. Trabalhos de maior risco ou regulamentados não devem ser abertos sem análise jurídica, de segurança e operacional específica para cada jurisdição."],
    "Policies": ["Políticas", "Políticas"],
    "Workars-specific planning drafts for privacy, terms, community standards, moderation, appeals, verification, and accessibility/safety are included. They are not legal advice or final public policies; they describe no active operation.": ["Se incluyen borradores de planificación específicos de Workars sobre privacidad, términos, normas de la comunidad, moderación, apelaciones, verificación y accesibilidad/seguridad. No son asesoría legal ni políticas públicas definitivas; no describen ninguna operación activa.", "São incluídos rascunhos de planejamento específicos da Workars sobre privacidade, termos, diretrizes comunitárias, moderação, recursos, verificação e acessibilidade/segurança. Não são aconselhamento jurídico nem políticas públicas definitivas; não descrevem nenhuma operação ativa."],
    "Status": ["Estado", "Status"],
    "The pages are static mockups. There are no live opportunities, user accounts, portfolio uploads, Laurel reports, identity checks, protected anonymity, persistent public records, responses, Aura score/ATP calculations, Veritas-to-Aura integration, moderation operations, or production controls. All sample work, reports, and feedback are explicitly fictional.": ["Las páginas son maquetas estáticas. No hay oportunidades activas, cuentas de usuario, cargas de portafolios, informes de Laurel, verificaciones de identidad, anonimato protegido, registros públicos persistentes, respuestas, cálculos de puntuaciones Aura/ATP, integración de Veritas con Aura, operaciones de moderación ni controles de producción. Todos los ejemplos de trabajo, informes y comentarios son explícitamente ficticios.", "As páginas são maquetes estáticas. Não há oportunidades ativas, contas de usuário, envio de portfólios, denúncias Laurel, verificações de identidade, anonimato protegido, registros públicos persistentes, respostas, cálculos de pontuação Aura/ATP, integração do Veritas com Aura, operações de moderação ou controles de produção. Todos os exemplos de trabalho, denúncias e comentários são explicitamente fictícios."],
    "Not included": ["No incluido", "Não incluído"],
    "This prototype contains no user data, legal identities, internal corporate history, private policies, financial or investor materials, other-company code, credentials, or deployment configuration. It does not configure Workars.com DNS, Cloudflare, or hosting.": ["Este prototipo no contiene datos de usuarios, identidades legales, historial corporativo interno, políticas privadas, material financiero o para inversionistas, código de otras empresas, credenciales ni configuración de despliegue. No configura el DNS de Workars.com, Cloudflare ni alojamiento.", "Este protótipo não contém dados de usuários, identidades legais, histórico corporativo interno, políticas privadas, materiais financeiros ou para investidores, código de outras empresas, credenciais nem configuração de implantação. Ele não configura DNS da Workars.com, Cloudflare ou hospedagem."],
    "Validation before further build-out": ["Validación antes de ampliar el desarrollo", "Validação antes de ampliar o desenvolvimento"],
    "Validate whether people understand the Industries and Portfolios sections, the project-level evidence model, and the limits of Aura Trust and Veritas Core. Do not add real listings, personal data, scoring, or higher-risk categories without evidence, appropriate controls, and professional review.": ["Valida si las personas comprenden las secciones Industrias y Portafolios, el modelo de evidencias por proyecto y los límites de Aura Trust y Veritas Core. No agregues ofertas reales, datos personales, puntuación ni categorías de mayor riesgo sin evidencias, protecciones adecuadas y revisión profesional.", "Valide se as pessoas entendem as seções Indústrias e Portfólios, o modelo de evidências por projeto e os limites de Aura Trust e Veritas Core. Não adicione anúncios reais, dados pessoais, pontuação ou categorias de maior risco sem evidências, proteções adequadas e análise profissional."],
    "Workars Privacy Notice — planning draft": ["Aviso de privacidad de Workars — borrador de planificación", "Aviso de privacidade da Workars — rascunho de planejamento"],
    "Status: Internal product-planning draft. Not a statement about a live service, legal advice, or a final notice. Obtain qualified privacy and legal review for each intended jurisdiction before collecting personal information.": ["Estado: Borrador interno de planificación de producto. No es una declaración sobre un servicio activo, asesoría legal ni aviso definitivo. Antes de recopilar información personal, solicita revisión profesional de privacidad y legal para cada jurisdicción prevista.", "Status: Rascunho interno de planejamento de produto. Não é declaração sobre um serviço ativo, aconselhamento jurídico nem aviso definitivo. Antes de coletar informações pessoais, solicite análise profissional de privacidade e jurídica para cada jurisdição pretendida."],
    "Current prototype": ["Prototipo actual", "Protótipo atual"],
    "This repository is a static local concept. It has no account system, submission forms, analytics, backend, or active collection of portfolio, review, identity, or employment data. Do not enter real personal or confidential information into the prototype.": ["Este repositorio es un concepto estático local. No tiene sistema de cuentas, formularios de envío, analítica, backend ni recopilación activa de datos de portafolios, reseñas, identidad o empleo. No ingreses información personal real ni información confidencial en el prototipo.", "Este repositório é um conceito estático local. Não tem sistema de contas, formulários de envio, análise de dados, backend nem coleta ativa de dados de portfólios, avaliações, identidade ou emprego. Não insira informações pessoais reais nem informações confidenciais no protótipo."],
    "Future design principles": ["Principios de diseño futuro", "Princípios de projeto futuro"],
    "If a service is developed, it should explain in plain language what information is collected, for which specific purpose, who can see it, how long it is retained, and how people can access, correct, export, or request deletion where applicable. Collect only what is needed and define retention periods before launch.": ["Si se desarrolla un servicio, debería explicar en lenguaje sencillo qué información se recopila, con qué propósito específico, quién puede verla, cuánto tiempo se conserva y cómo las personas pueden acceder a ella, corregirla, exportarla o solicitar su eliminación cuando corresponda. Recopila únicamente lo necesario y define los plazos de conservación antes del lanzamiento.", "Se um serviço for desenvolvido, deve explicar em linguagem simples quais informações são coletadas, para qual finalidade específica, quem pode vê-las, por quanto tempo são retidas e como as pessoas podem acessá-las, corrigi-las, exportá-las ou solicitar sua exclusão quando aplicável. Colete apenas o necessário e defina os prazos de retenção antes do lançamento."],
    "Portfolio evidence and feedback should be shared only with appropriate permission. Avoid publishing identity documents, precise home addresses, sensitive personal information, confidential client material, or third-party data without a valid basis and safeguards. Do not reuse Aura Trust or portfolio information for unrelated decisions.": ["Las evidencias de portafolio y los comentarios solo deberían compartirse con el permiso correspondiente. Evita publicar documentos de identidad, direcciones exactas del domicilio, información personal sensible, material confidencial de clientes o datos de terceros sin una base válida y las protecciones necesarias. No reutilices información de Aura Trust o del portafolio para decisiones no relacionadas.", "Evidências de portfólio e comentários só devem ser compartilhados com a permissão adequada. Evite publicar documentos de identidade, endereços residenciais exatos, informações pessoais sensíveis, material confidencial de clientes ou dados de terceiros sem uma base válida e as proteções necessárias. Não reutilize informações do Aura Trust ou do portfólio para decisões sem relação com sua finalidade."],
    "Laurel and pseudonymous participation": ["Laurel y participación con seudónimo", "Laurel e participação sob pseudônimo"],
    "Laurel is only a static concept here; it does not accept reports, verify contributors, create public mini-profiles, or provide anonymity. A future design might allow a contributor who has completed a clearly scoped identity check to use a pseudonym publicly, but verification could not promise absolute anonymity: the service would still need to minimize and protect any retained data, state retention and access rules, and explain lawful disclosure and safety exceptions after qualified review. Do not treat identity verification as proof that a report is true. Define notice, correction, appeal, and removal processes for mistaken identity, privacy, safety, and legal concerns before collecting or publishing any report.": ["Aquí Laurel es solo un concepto estático: no acepta informes, verifica a quienes participan, crea miniperfiles públicos ni ofrece anonimato. Un diseño futuro podría permitir que una persona que haya completado una verificación de identidad de alcance claro use un seudónimo en público, pero la verificación no podría prometer anonimato absoluto. El servicio tendría que minimizar y proteger los datos conservados, definir las reglas de acceso y conservación y explicar las excepciones legales y de seguridad, previa revisión profesional. No trates la verificación de identidad como prueba de que un informe es cierto. Antes de recopilar o publicar informes, define procesos de aviso, corrección, apelación y retirada para casos de identidad equivocada y problemas de privacidad, seguridad o legalidad.", "Aqui, Laurel é apenas um conceito estático: não aceita denúncias, verifica participantes, cria miniperfis públicos nem oferece anonimato. Um projeto futuro poderia permitir que alguém que tenha concluído uma verificação de identidade de escopo claro use um pseudônimo publicamente, mas a verificação não poderia prometer anonimato absoluto. O serviço ainda precisaria minimizar e proteger os dados retidos, definir regras de acesso e retenção e explicar exceções legais e de segurança após análise profissional. Não trate a verificação de identidade como prova de que uma denúncia seja verdadeira. Antes de coletar ou publicar qualquer denúncia, defina processos de aviso, correção, recurso e remoção para identidade equivocada e questões legais, de privacidade ou segurança."],
    "Aura Trust and reputation": ["Aura Trust y reputación", "Aura Trust e reputação"],
    "Any future trust signal should identify its source, purpose, scope, date or recency, confidence where meaningful, and limits. Verification is not an endorsement or guarantee. Paid promotion must be distinguishable from earned reputation. Do not infer sensitive traits or make consequential automated decisions from portfolio evidence or reviews.": ["Toda señal de confianza futura debería identificar su fuente, propósito, alcance, fecha o vigencia, nivel de confianza cuando sea pertinente y límites. La verificación no es un respaldo ni una garantía. La promoción pagada debe distinguirse de la reputación ganada. No infieras atributos sensibles ni tomes decisiones automatizadas importantes a partir de evidencias de portafolios o reseñas.", "Qualquer sinal de confiança futuro deve identificar sua fonte, finalidade, escopo, data ou atualidade, nível de confiança quando pertinente e limites. Verificação não é endosso nem garantia. Promoção paga deve ser distinguível de reputação conquistada. Não infira características sensíveis nem tome decisões automatizadas importantes com base em evidências de portfólio ou avaliações."],
    "Choices, corrections, and contact": ["Opciones, correcciones y contacto", "Escolhas, correções e contato"],
    "A future service should provide clear privacy controls and a way to challenge inaccurate information, request correction, and raise a privacy concern. No contact channel or data-rights process is currently operating through this prototype.": ["Un servicio futuro debería ofrecer controles claros de privacidad y una manera de impugnar información inexacta, solicitar correcciones y plantear una inquietud de privacidad. Actualmente este prototipo no opera ningún canal de contacto ni proceso para ejercer derechos sobre los datos.", "Um serviço futuro deve oferecer controles claros de privacidade e uma forma de contestar informações imprecisas, solicitar correções e relatar uma preocupação de privacidade. Atualmente este protótipo não opera nenhum canal de contato nem processo para exercer direitos sobre dados."],
    "Workars Terms — planning draft": ["Términos de Workars — borrador de planificación", "Termos da Workars — rascunho de planejamento"],
    "Status: Internal product-planning draft. Not legal advice, a binding agreement, or evidence that Workars is operating. Requires qualified legal review and jurisdiction-specific adaptation before use.": ["Estado: Borrador interno de planificación de producto. No es asesoría legal, acuerdo vinculante ni evidencia de que Workars esté operando. Requiere revisión jurídica profesional y adaptación a cada jurisdicción antes de usarse.", "Status: Rascunho interno de planejamento de produto. Não é aconselhamento jurídico, acordo vinculante nem evidência de que a Workars esteja operando. Exige análise jurídica profissional e adaptação a cada jurisdição antes do uso."],
    "Prototype status": ["Estado del prototipo", "Status do protótipo"],
    "Workars.com is represented here by static concept pages only. There are no active accounts, listings, hiring or payment services, portfolio uploads, reviews, verification, or dispute operations. Examples are fictional and are not offers, endorsements, or guarantees.": ["Workars.com aparece aquí únicamente en páginas conceptuales estáticas. No hay cuentas activas, ofertas, servicios de contratación o pagos, cargas de portafolio, reseñas, verificaciones ni operaciones de resolución de disputas. Los ejemplos son ficticios y no representan ofertas, respaldos ni garantías.", "A Workars.com aparece aqui somente em páginas conceituais estáticas. Não há contas ativas, vagas, serviços de contratação ou pagamento, envio de portfólios, avaliações, verificações nem operações de resolução de disputas. Os exemplos são fictícios e não representam ofertas, endossos ou garantias."],
    "Possible future scope": ["Posible alcance futuro", "Possível escopo futuro"],
    "Any future terms should define the service, eligibility, user responsibilities, permitted content, intellectual-property permissions, moderation and appeal processes, fees if any, account closure, liability, and governing law. Those matters have not been finalized by this prototype.": ["Todo término futuro debería definir el servicio, los requisitos de elegibilidad, las responsabilidades de los usuarios, el contenido permitido, los permisos de propiedad intelectual, los procesos de moderación y apelación, las tarifas si las hubiera, el cierre de cuentas y la ley aplicable. Este prototipo no ha finalizado esos asuntos.", "Quaisquer termos futuros devem definir o serviço, os requisitos de elegibilidade, as responsabilidades dos usuários, o conteúdo permitido, as permissões de propriedade intelectual, os processos de moderação e recurso, eventuais tarifas, o encerramento de contas e a lei aplicável. Este protótipo não finalizou esses assuntos."],
    "People should share only work they own or are authorized to display, and should not misrepresent their role, credentials, clients, outcomes, or endorsements. No person should rely on a profile, review, verification mark, or Aura Trust signal as a guarantee of identity, safety, competence, employment, or results.": ["Las personas deberían compartir únicamente trabajos de su propiedad o que estén autorizadas a mostrar, y no tergiversar su función, credenciales, clientes, resultados ni respaldos. Nadie debería depender de un perfil, una reseña, una marca de verificación o una señal de Aura Trust como garantía de identidad, seguridad, competencia, empleo o resultados.", "As pessoas devem compartilhar apenas trabalhos que lhes pertençam ou que estejam autorizadas a exibir, sem deturpar sua função, credenciais, clientes, resultados ou endossos. Ninguém deve confiar em um perfil, avaliação, selo de verificação ou sinal do Aura Trust como garantia de identidade, segurança, competência, emprego ou resultados."],
    "Any future Laurel terms must distinguish opinion, personal experience, allegations, and independently corroborated facts. A contributor's identity check would not prove the truth of a report or the identity of an unclaimed subject. Public pseudonyms after verification would not mean guaranteed anonymity. Content could be corrected, restricted, or removed under a defined process for errors, privacy, safety, legal obligations, and appeals; no permanent-public-record promise is made. These rules are planning notes, not legal advice or launch-ready terms.": ["Los términos futuros de Laurel deberían distinguir opiniones, experiencias personales, alegaciones y hechos corroborados de forma independiente. La verificación de identidad de quien contribuye no demostraría la veracidad del informe ni la identidad de un sujeto sin reclamar. Los seudónimos públicos después de una verificación no significarían anonimato garantizado. El contenido podría corregirse, restringirse o retirarse mediante un proceso definido para errores, privacidad, seguridad, obligaciones legales y apelaciones; no se promete un registro público permanente. Estas son notas de planificación, no asesoría legal ni términos listos para el lanzamiento.", "Quaisquer termos futuros do Laurel devem distinguir opiniões, experiências pessoais, alegações e fatos corroborados de forma independente. A verificação de identidade de quem contribui não provaria a veracidade da denúncia nem a identidade de um sujeito não reivindicado. Pseudônimos públicos após a verificação não significariam anonimato garantido. O conteúdo poderia ser corrigido, restringido ou removido por um processo definido para erros, privacidade, segurança, obrigações legais e recursos; não há promessa de registro público permanente. Estas são notas de planejamento, não aconselhamento jurídico nem termos prontos para lançamento."],
    "No current relationship or service": ["Sin relación ni servicio actual", "Nenhuma relação ou serviço atual"],
    "These pages do not create an employment, agency, partnership, or client relationship. The prototype does not provide legal, financial, employment, or safety advice. No payments, contracts, or applications can be made through it.": ["Estas páginas no crean una relación de empleo, agencia, sociedad ni cliente. El prototipo no ofrece asesoría legal, financiera, laboral ni de seguridad. No se pueden realizar pagos, contratos ni postulaciones a través de él.", "Estas páginas não criam relação de emprego, agência, sociedade ou cliente. O protótipo não fornece aconselhamento jurídico, financeiro, de emprego ou segurança. Não é possível realizar pagamentos, contratos ou candidaturas por meio dele."],
    "Proposed structure": ["Estructura propuesta", "Estrutura proposta"],
    "Planning draft": ["Borrador de planificación", "Rascunho de planejamento"],
    "Workars.com · concept": ["Workars.com · concepto", "Workars.com · conceito"],
    "See the proposed structure →": ["Ver la estructura propuesta →", "Ver a estrutura proposta →"],
    "Language": ["Idioma", "Idioma"],
    "English": ["English", "English"],
    "Español": ["Español", "Español"],
    "Português": ["Português", "Português"],
    "Main navigation": ["Navegación principal", "Navegação principal"],
    "Sample profile": ["Perfil de ejemplo", "Perfil de exemplo"],
    "Explore work": ["Explorar trabajo", "Explorar trabalho"],
    "Home": ["Inicio", "Início"],
    "Sample Laurel wall": ["Muro Laurel de ejemplo", "Mural Laurel de exemplo"],
    "About Portfolios": ["Acerca de Portafolios", "Sobre Portfólios"],
    "Aura Trust documentation": ["Documentación de Aura Trust", "Documentação do Aura Trust"],
    "Privacy": ["Privacidad", "Privacidade"],
    "Terms": ["Términos", "Termos"],
    "Product overview": ["Resumen del producto", "Visão geral do produto"],
    "Laurel safeguards": ["Protecciones de Laurel", "Proteções do Laurel"],
    "Sample profile wall": ["Muro de perfil de ejemplo", "Mural de perfil de exemplo"],
    "Explore industries": ["Explorar sectores", "Explorar setores"],
    "Explore portfolios": ["Explorar portafolios", "Explorar portfólios"],
    "Explore Industries →": ["Explorar Industrias →", "Explorar Indústrias →"],
    "Explore Portfolios →": ["Explorar Portafolios →", "Explorar Portfólios →"],
    "Explore Laurel →": ["Explorar Laurel →", "Explorar Laurel →"],
    "Explore Aura Trust →": ["Explorar Aura Trust →", "Explorar Aura Trust →"],
    "See sample Workars profile →": ["Ver el perfil de ejemplo de Workars →", "Ver o perfil de exemplo da Workars →"],
    "See the sample Workars profile and Laurel wall": ["Ver el perfil de ejemplo de Workars y su muro Laurel", "Ver o perfil de exemplo da Workars e seu mural Laurel"],
    "Browse Industries": ["Ver Industrias", "Ver Indústrias"],
    "Read the Laurel reputation and safeguards draft →": ["Leer el borrador sobre reputación y protecciones de Laurel →", "Ler o rascunho sobre reputação e proteções do Laurel →"],
    "Concept prototype only. No accounts, live opportunities, verified profiles, or submissions are available. Do not enter personal information.": [
      "Prototipo conceptual únicamente. No hay cuentas, oportunidades activas, perfiles verificados ni envíos disponibles. No ingreses información personal.",
      "Protótipo conceitual apenas. Não há contas, oportunidades ativas, perfis verificados ou envios disponíveis. Não insira informações pessoais."
    ],
    "Concept only: no opportunities, worker accounts, applications, or submissions are active. Do not enter personal information.": [
      "Solo es un concepto: no hay oportunidades, cuentas de trabajadores, postulaciones ni envíos activos. No ingreses información personal.",
      "É apenas um conceito: não há oportunidades, contas de trabalhadores, candidaturas ou envios ativos. Não insira informações pessoais."
    ],
    "Concept documentation only. Aura Trust, ATP, and the Veritas Core connection are not active product features.": [
      "Solo es documentación conceptual. Aura Trust, ATP y la conexión con Veritas Core no son funciones activas del producto.",
      "Apenas documentação conceitual. Aura Trust, ATP e a conexão com Veritas Core não são recursos ativos do produto."
    ],
    "Static concept only. No portfolio uploads, comments, client reviews, or worker accounts are active. Every example is fictional.": [
      "Solo es un concepto estático. No están activos la carga de portafolios, los comentarios, las reseñas de clientes ni las cuentas de trabajadores. Todos los ejemplos son ficticios.",
      "Apenas um conceito estático. Não estão ativos o envio de portfólios, comentários, avaliações de clientes ou contas de trabalhadores. Todos os exemplos são fictícios."
    ],
    "Concept prototype only. No Laurel accounts, reports, identity checks, responses, public records, or protected anonymity are active. Every example below is fictional; do not enter personal information.": [
      "Prototipo conceptual únicamente. No hay cuentas de Laurel, informes, verificaciones de identidad, respuestas, registros públicos ni anonimato protegido activos. Todos los ejemplos son ficticios; no ingreses información personal.",
      "Protótipo conceitual apenas. Não há contas do Laurel, denúncias, verificações de identidade, respostas, registros públicos ou anonimato protegido ativos. Todos os exemplos abaixo são fictícios; não insira informações pessoais."
    ],
    "This entire profile is a fictional design example. No worker account, work evidence, comments, reviews, verification, or availability data is real.": [
      "Todo el perfil es un ejemplo de diseño ficticio. Ninguna cuenta de trabajador, evidencia laboral, comentario, reseña, verificación ni dato de disponibilidad es real.",
      "Todo o perfil é um exemplo de design fictício. Nenhuma conta de trabalhador, evidência de trabalho, comentário, avaliação, verificação ou dado de disponibilidade é real."
    ],
    "Fictional examples only. No opportunities, employers, applications, or budgets are real. Buttons and forms are intentionally omitted; do not submit personal information.": [
      "Solo hay ejemplos ficticios. Ninguna oportunidad, empresa, postulación ni presupuesto es real. Se omitieron intencionalmente los botones y formularios; no envíes información personal.",
      "Apenas exemplos fictícios. Nenhuma oportunidade, empregador, candidatura ou orçamento é real. Botões e formulários foram intencionalmente omitidos; não envie informações pessoais."
    ],
    "A network with clear boundaries": ["Una red con límites claros", "Uma rede com limites claros"],
    "Find work that fits.": ["Encuentra un trabajo que encaje contigo.", "Encontre um trabalho que combine com você."],
    "See the context.": ["Conoce el contexto.", "Entenda o contexto."],
    "Explore opportunities across industries, then see each worker’s portfolio as a project-by-project wall of work evidence, comments, and client or employer reviews.": [
      "Explora oportunidades en distintos sectores y luego consulta el portafolio de cada trabajador como un muro organizado por proyectos, con evidencias de trabajo, comentarios y reseñas de clientes o empleadores.",
      "Explore oportunidades em diferentes setores e depois veja o portfólio de cada trabalhador como um mural organizado por projeto, com evidências de trabalho, comentários e avaliações de clientes ou empregadores."
    ],
    "The Workars idea": ["La idea de Workars", "A ideia da Workars"],
    "Opportunity first.": ["Primero, las oportunidades.", "Oportunidades em primeiro lugar."],
    "Trust with context.": ["Confianza con contexto.", "Confiança com contexto."],
    "Signals can inform a decision; they never guarantee a person, a job, or an outcome.": [
      "Las señales pueden aportar contexto a una decisión; nunca garantizan a una persona, un empleo ni un resultado.",
      "Sinais podem contextualizar uma decisão; nunca garantem uma pessoa, um emprego ou um resultado."
    ],
    "Industries and Portfolios": ["Industrias y Portafolios", "Indústrias e Portfólios"],
    "Choose how you want to explore.": ["Elige cómo quieres explorar.", "Escolha como você quer explorar."],
    "Explore the concept as a person looking for work or as an employer. Examples are fictional; there are no active listings, accounts, or hiring tools.": [
      "Explora el concepto como persona que busca trabajo o como empleador. Los ejemplos son ficticios; no hay ofertas activas, cuentas ni herramientas de contratación.",
      "Explore o conceito como pessoa em busca de trabalho ou como empregador. Os exemplos são fictícios; não há vagas ativas, contas nem ferramentas de contratação."
    ],
    "For people looking for work": ["Para quienes buscan trabajo", "Para quem busca trabalho"],
    "Find work and create a portfolio": ["Buscar trabajo y crear un portafolio", "Buscar trabalho e criar um portfólio"],
    "Explore Industries and see an example profile. Creating a portfolio is not yet available.": [
      "Explora Industrias y consulta un perfil de ejemplo. Crear un portafolio aún no está disponible.",
      "Explore Indústrias e veja um perfil de exemplo. A criação de portfólios ainda não está disponível."
    ],
    "Explore Industries": ["Explorar Industrias", "Explorar Indústrias"],
    "See example portfolio": ["Ver portafolio de ejemplo", "Ver portfólio de exemplo"],
    "For employers": ["Para empleadores", "Para empregadores"],
    "See how Portfolios could help employers explore people's work. The examples are fictional and hiring is not available.": [
      "Descubre cómo Portafolios podría ayudar a empleadores a explorar el trabajo de las personas. Los ejemplos son ficticios y no se puede contratar desde aquí.",
      "Veja como Portfólios poderia ajudar empregadores a explorar o trabalho das pessoas. Os exemplos são fictícios e não é possível contratar por aqui."
    ],
    "Explore Portfolios": ["Explorar Portafolios", "Explorar Portfólios"],
    "Work with us": ["Trabaja con nosotros", "Trabalhe conosco"],
    "Interested in working with C-12 or Workars?": ["¿Te interesa trabajar con C-12 o Workars?", "Tem interesse em trabalhar com C-12 ou Workars?"],
    "One work network. Two ways to explore.": ["Una red de trabajo. Dos formas de explorar.", "Uma rede de trabalho. Duas formas de explorar."],
    "Industries help people discover opportunities. Portfolios show evidence and feedback by completed work, for workers in every field. This static prototype has no live listings or user activity.": [
      "Industrias ayuda a descubrir oportunidades. Portafolios muestra evidencias y comentarios sobre trabajos realizados, para trabajadores de cualquier sector. Este prototipo estático no tiene ofertas activas ni actividad de usuarios.",
      "Indústrias ajuda a descobrir oportunidades. Portfólios mostra evidências e comentários sobre trabalhos concluídos, para trabalhadores de qualquer área. Este protótipo estático não tem vagas ativas nem atividade de usuários."
    ],
    "Find work across fields": ["Encuentra trabajo en distintos sectores", "Encontre trabalho em diferentes áreas"],
    "Browse broad industry paths with category-specific context, requirements, and safeguards.": [
      "Explora distintas áreas con información, requisitos y protecciones específicas para cada categoría.",
      "Explore diferentes áreas com informações, requisitos e proteções específicas para cada categoria."
    ],
    "Show what you’ve done": ["Muestra lo que has hecho", "Mostre o que você já fez"],
    "Build a profile wall of work evidence, with comments and reviews attached to each project.": [
      "Crea un muro de perfil con evidencias de trabajo, comentarios y reseñas vinculados a cada proyecto.",
      "Monte um mural de perfil com evidências de trabalho, comentários e avaliações vinculados a cada projeto."
    ],
    "Community reputation · Laurel": ["Reputación de la comunidad · Laurel", "Reputação da comunidade · Laurel"],
    "Share a work experience with context.": ["Comparte una experiencia laboral con contexto.", "Compartilhe uma experiência de trabalho com contexto."],
    "Laurel is the proposed shared wall on each Workars profile; every review or comment shown there is a Laurel. Profiles can be discovered through Industries or Portfolios. Reports are not proof by themselves and do not produce a verified reputation score.": [
      "Laurel es el muro compartido propuesto para cada perfil de Workars; cada reseña o comentario que aparece allí es un Laurel. Los perfiles se pueden encontrar en Industrias o Portafolios. Los informes, por sí solos, no son pruebas ni generan una puntuación de reputación verificada.",
      "Laurel é o mural compartilhado proposto para cada perfil da Workars; cada avaliação ou comentário exibido ali é um Laurel. Os perfis podem ser encontrados em Indústrias ou Portfólios. Denúncias, por si só, não são provas nem geram uma pontuação de reputação verificada."
    ],
    "The prototype has no accounts, identity checks, posts, or protected anonymity. Every example is fictional.": [
      "El prototipo no tiene cuentas, verificaciones de identidad, publicaciones ni anonimato protegido. Todos los ejemplos son ficticios.",
      "O protótipo não tem contas, verificações de identidade, publicações ou anonimato protegido. Todos os exemplos são fictícios."
    ],
    "Planned structure": ["Estructura propuesta", "Estrutura proposta"],
    "Workars is envisioned as a child company beneath an unnamed parent.": [
      "Workars se concibe como una empresa hija de una matriz aún sin nombre.",
      "A Workars é concebida como uma empresa subsidiária de uma matriz ainda sem nome."
    ],
    "This is a product and business concept, not evidence of incorporation, ownership, or a legal relationship.": [
      "Es un concepto de producto y negocio, no una prueba de constitución, propiedad ni relación jurídica.",
      "Este é um conceito de produto e negócio, não uma comprovação de constituição, propriedade ou vínculo jurídico."
    ],
    "Parent company · name and legal form undecided": ["Empresa matriz · nombre y forma jurídica por definir", "Empresa matriz · nome e forma jurídica a definir"],
    "Workars.com · proposed child company and work platform": ["Workars.com · empresa hija y plataforma laboral propuestas", "Workars.com · empresa subsidiária e plataforma de trabalho propostas"],
    "Discover work across fields.": ["Descubre oportunidades laborales en distintos sectores.", "Descubra oportunidades de trabalho em diferentes áreas."],
    "Industry is one way to find relevant opportunities. Discovering a worker through Industries or Portfolios leads to the same Workars profile and shared Laurel wall. Each category still needs clear expectations and safeguards appropriate to its work and location.": [
      "El sector es una forma de encontrar oportunidades relevantes. Tanto Industrias como Portafolios llevan al mismo perfil de Workars y a su muro Laurel compartido. Cada categoría necesita expectativas claras y protecciones adecuadas al trabajo y al lugar.",
      "A área é uma forma de encontrar oportunidades relevantes. Tanto Indústrias quanto Portfólios levam ao mesmo perfil da Workars e ao seu mural Laurel compartilhado. Cada categoria precisa de expectativas claras e proteções adequadas ao trabalho e ao local."
    ],
    "01 · Digital & technology": ["01 · Tecnología y entorno digital", "01 · Tecnologia e ambiente digital"],
    "Technology": ["Tecnología", "Tecnologia"],
    "Software, IT support, data, design, digital media, and product work.": ["Software, soporte de TI, datos, diseño, medios digitales y desarrollo de productos.", "Software, suporte de TI, dados, design, mídia digital e desenvolvimento de produtos."],
    "02 · Business services": ["02 · Servicios empresariales", "02 · Serviços empresariais"],
    "Professional services": ["Servicios profesionales", "Serviços profissionais"],
    "Operations, administration, marketing, bookkeeping, and consulting.": ["Operaciones, administración, marketing, contabilidad y consultoría.", "Operações, administração, marketing, contabilidade e consultoria."],
    "03 · Hands-on work": ["03 · Trabajo práctico", "03 · Trabalho prático"],
    "Skilled trades": ["Oficios especializados", "Ofícios especializados"],
    "Repair, construction support, installation, maintenance, and making.": ["Reparación, apoyo en construcción, instalación, mantenimiento y fabricación.", "Reparos, apoio à construção, instalação, manutenção e fabricação."],
    "04 · Place-based work": ["04 · Servicios locales", "04 · Serviços locais"],
    "Local services": ["Servicios locales", "Serviços locais"],
    "Hospitality, events, logistics, home services, and neighborhood work.": ["Hospitalidad, eventos, logística, servicios para el hogar y trabajo comunitario.", "Hospitalidade, eventos, logística, serviços domésticos e trabalho comunitário."],
    "05 · Learning & community": ["05 · Aprendizaje y comunidad", "05 · Aprendizagem e comunidade"],
    "Education & community": ["Educación y comunidad", "Educação e comunidade"],
    "Tutoring, language support, mentoring, nonprofit, and community projects.": ["Tutorías, apoyo lingüístico, mentoría y proyectos comunitarios y sin fines de lucro.", "Aulas particulares, apoio linguístico, mentoria e projetos comunitários e sem fins lucrativos."],
    "06 · Arts & creative work": ["06 · Arte y trabajo creativo", "06 · Arte e trabalho criativo"],
    "Creative practice": ["Práctica creativa", "Prática criativa"],
    "Visual arts, photography, video, music, craft, writing, and creative services.": ["Artes visuales, fotografía, video, música, artesanía, escritura y servicios creativos.", "Artes visuais, fotografia, vídeo, música, artesanato, escrita e serviços criativos."],
    "Separate review required": ["Requiere revisión específica", "Requer análise específica"],
    "Higher-risk or regulated work": ["Trabajo de mayor riesgo o regulado", "Trabalho de maior risco ou regulamentado"],
    "Health, care, financial, licensed, child-facing, and other sensitive work needs jurisdiction-specific review and stronger operational safeguards before any pilot.": [
      "Antes de cualquier prueba piloto, los trabajos de salud, cuidados, finanzas, actividades reguladas, atención a menores y otros ámbitos sensibles necesitan revisión según la jurisdicción y mayores protecciones operativas.",
      "Antes de qualquer projeto-piloto, trabalhos de saúde, cuidados, finanças, atividades regulamentadas, atendimento a crianças e outras áreas sensíveis precisam de análise conforme a jurisdição e de proteções operacionais mais robustas."
    ],
    "Aura · proposed Workars tool": ["Aura · herramienta propuesta de Workars", "Aura · ferramenta proposta da Workars"],
    "A proposed way to present contextual evidence about work and experiences without treating one number as a verdict on a person.": [
      "Una propuesta para presentar evidencias contextualizadas sobre el trabajo y las experiencias, sin tratar un número como veredicto sobre una persona.",
      "Uma proposta para apresentar evidências contextualizadas sobre trabalho e experiências, sem tratar um número como veredito sobre uma pessoa."
    ],
    "Evidence with context": ["Evidencia con contexto", "Evidências com contexto"],
    "Show what a signal can and cannot tell you": ["Distingue lo que una señal puede y no puede decirte", "Entenda o que um sinal pode ou não dizer"],
    "A future signal should state its source, purpose, scope, date, limits, and correction path. Reviews should relate to a real completed work interaction. Verification, earned reputation, and paid promotion stay distinct.": [
      "Toda señal futura debería indicar su fuente, propósito, alcance, fecha, límites y vía de corrección. Las reseñas deberían referirse a una interacción laboral real ya concluida. La verificación, la reputación ganada y la promoción pagada deben mantenerse separadas.",
      "Todo sinal futuro deve indicar sua fonte, finalidade, escopo, data, limites e forma de correção. As avaliações devem se referir a uma interação de trabalho real e concluída. Verificação, reputação conquistada e promoção paga devem permanecer distintas."
    ],
    "Aura Trust Points · ATP": ["Aura Trust Points · ATP", "Aura Trust Points · ATP"],
    "ATP are not defined or calculated here": ["Aquí no se definen ni calculan ATP", "Os ATP não são definidos nem calculados aqui"],
    "ATP is a proposed points concept for summarizing checkable evidence tied to work and experience. No criteria, formula, weights, point values, or validated score are approved or implemented. The profile example has no score; the earlier experimental reputation formulas are explicitly unapproved.": [
      "ATP es una propuesta de puntos para resumir evidencias verificables relacionadas con el trabajo y la experiencia. No se han aprobado ni implementado criterios, fórmulas, ponderaciones, valores de puntos ni puntuaciones validadas. El perfil de ejemplo no tiene puntuación; las fórmulas experimentales anteriores de reputación no están aprobadas.",
      "ATP é uma proposta de pontos para resumir evidências verificáveis relacionadas ao trabalho e à experiência. Não foram aprovados nem implementados critérios, fórmulas, pesos, valores de pontos ou pontuações validadas. O perfil de exemplo não tem pontuação; as fórmulas experimentais anteriores de reputação não estão aprovadas."
    ],
    "Separate evidence domains": ["Ámbitos de evidencia separados", "Áreas de evidência distintas"],
    "Veritas Core concerns content. Aura concerns work context.": ["Veritas Core trata del contenido. Aura trata del contexto laboral.", "Veritas Core trata de conteúdo. Aura trata do contexto de trabalho."],
    "The existing local backend can store a content claim, source reference, human finding, notes, and limitations. It does not automatically research sources, verify a claim, or produce a certificate. No connection sends Veritas reports into an Aura profile or score.": [
      "El backend local existente puede guardar una afirmación sobre contenido, una referencia a la fuente, una conclusión humana, notas y limitaciones. No investiga fuentes automáticamente, no verifica afirmaciones ni emite certificados. Ninguna conexión envía informes de Veritas a un perfil o puntuación de Aura.",
      "O backend local existente pode armazenar uma alegação sobre conteúdo, referência à fonte, conclusão humana, anotações e limitações. Ele não pesquisa fontes automaticamente, não verifica alegações nem emite certificados. Nenhuma conexão envia relatórios do Veritas para um perfil ou pontuação do Aura."
    ],
    "A future, permissioned project link could reference a scoped Veritas report as evidence about that project—not as an automatic judgment or reputation score for a worker. Any exchange needs explicit purpose, authorization, source attribution, limits, and a way to challenge an incorrect link.": [
      "En el futuro, un vínculo autorizado a un proyecto podría citar un informe delimitado de Veritas como evidencia sobre ese proyecto, no como juicio o puntuación automática sobre un trabajador. Todo intercambio requiere un propósito explícito, autorización, atribución de la fuente, límites y una vía para impugnar un vínculo incorrecto.",
      "No futuro, um vínculo autorizado a um projeto poderia citar um relatório delimitado do Veritas como evidência sobre aquele projeto, não como julgamento ou pontuação automática de um trabalhador. Qualquer compartilhamento exige finalidade explícita, autorização, atribuição da fonte, limites e uma forma de contestar um vínculo incorreto."
    ],
    "Workars · proposed owner and provider": ["Workars · titular y proveedora propuestos", "Workars · titular e provedora propostas"],
    "C-12 · proposed subsidiary owner": ["C-12 · titular subsidiaria propuesta", "C-12 · titular subsidiária proposta"],
    "Aura Trust · work and experience context": ["Aura Trust · contexto laboral y de experiencias", "Aura Trust · contexto de trabalho e experiências"],
    "Veritas Core · content evidence review": ["Veritas Core · revisión de evidencias de contenido", "Veritas Core · análise de evidências de conteúdo"],
    "The ownership diagram reflects a proposed product direction, not a confirmed corporate structure. Earlier project documents describe a different product arrangement. No transfer, legal subsidiary, ownership right, or technical integration is established; reconcile the model and obtain appropriate professional review before making legal or operational claims.": [
      "El diagrama de propiedad refleja una dirección de producto propuesta, no una estructura corporativa confirmada. Documentos anteriores del proyecto describen otra organización de productos. No se ha establecido ninguna transferencia, subsidiaria legal, derecho de propiedad ni integración técnica; resuelve estas diferencias y solicita asesoría profesional antes de hacer afirmaciones jurídicas u operativas.",
      "O diagrama de propriedade reflete uma direção de produto proposta, não uma estrutura corporativa confirmada. Documentos anteriores do projeto descrevem outra organização de produtos. Não foi estabelecida nenhuma transferência, subsidiária legal, direito de propriedade ou integração técnica; resolva essas diferenças e obtenha orientação profissional antes de fazer afirmações jurídicas ou operacionais."
    ],
    "No composite reputation score is approved. People would need to see the evidence, respond, request corrections, and appeal consequential decisions. This static prototype has none of those operating workflows.": [
      "No se ha aprobado una puntuación compuesta de reputación. Las personas deberían poder consultar las evidencias, responder, solicitar correcciones y apelar decisiones importantes. Este prototipo estático no cuenta con esos procesos operativos.",
      "Nenhuma pontuação composta de reputação foi aprovada. As pessoas devem poder consultar as evidências, responder, solicitar correções e recorrer de decisões importantes. Este protótipo estático não dispõe desses processos operacionais."
    ],
    "Laurel · shared Workars profile wall": ["Laurel · muro compartido del perfil de Workars", "Laurel · mural compartilhado do perfil da Workars"],
    "Work experiences, with context.": ["Experiencias laborales con contexto.", "Experiências de trabalho com contexto."],
    "Laurel is proposed as a C-12 feature within Workars profiles, not a separate profile or account. The same profile can be reached through Industries or Portfolios; every review or comment on its shared wall is a Laurel. This is a concept, not a confirmed legal ownership structure.": [
      "Se propone Laurel como una función de C-12 dentro de los perfiles de Workars, no como un perfil o cuenta aparte. Se puede llegar al mismo perfil desde Industrias o Portafolios; cada reseña o comentario de su muro compartido es un Laurel. Es un concepto, no una estructura legal de propiedad confirmada.",
      "Laurel é proposto como um recurso da C-12 dentro dos perfis da Workars, não como um perfil ou conta separada. É possível acessar o mesmo perfil por Indústrias ou Portfólios; cada avaliação ou comentário do mural compartilhado é um Laurel. Este é um conceito, não uma estrutura jurídica de propriedade confirmada."
    ],
    "A proposed Laurel": ["Laurel propuesto", "Laurel proposto"],
    "Reports should be understood, not treated as proof.": ["Los informes deben entenderse, no tratarse como pruebas.", "As denúncias devem ser compreendidas, não tratadas como provas."],
    "A report could create an unclaimed mini-profile for its subject. That status would mean only that a report was submitted; it would not confirm the subject exists, is correctly identified, or that an allegation is true.": [
      "Un informe podría crear un miniperfil sin reclamar para la persona o entidad mencionada. Ese estado solo indicaría que se envió un informe; no confirmaría que el sujeto existe, está bien identificado ni que la alegación sea cierta.",
      "Uma denúncia poderia criar um miniperfil não reivindicado para a pessoa ou entidade mencionada. Esse status indicaria apenas que uma denúncia foi enviada; não confirmaria que o sujeito existe, foi identificado corretamente ou que a alegação seja verdadeira."
    ],
    "Separate first-person experience, opinion, allegation, and independently corroborated evidence. A contributor identity check would not prove the content of a report.": [
      "Distingue los relatos en primera persona, las opiniones, las alegaciones y las evidencias corroboradas de forma independiente. Verificar la identidad de quien participa no demostraría que el contenido de un informe es cierto.",
      "Diferencie relatos em primeira pessoa, opiniões, alegações e evidências corroboradas de forma independente. Verificar a identidade de quem participa não provaria que o conteúdo de uma denúncia é verdadeiro."
    ],
    "Proposed boundaries": ["Límites propuestos", "Limites propostos"],
    "No single score or verdict": ["Sin una puntuación o veredicto único", "Sem uma pontuação ou veredito único"],
    "Keep identity checks separate from evidence review.": ["Mantén separadas las verificaciones de identidad y la revisión de evidencias.", "Mantenha as verificações de identidade separadas da análise de evidências."],
    "Show context, source, status, date, and limits.": ["Muestra el contexto, la fuente, el estado, la fecha y los límites.", "Mostre o contexto, a fonte, o status, a data e os limites."],
    "Provide correction, safety, and appeal routes.": ["Ofrece vías de corrección, seguridad y apelación.", "Ofereça canais de correção, segurança e recurso."],
    "Do not convert a report into Aura Trust Points.": ["No conviertas un informe en Aura Trust Points.", "Não transforme uma denúncia em Aura Trust Points."],
    "Static illustrations · fictional only": ["Ilustraciones estáticas · solo ficticias", "Ilustrações estáticas · apenas fictícias"],
    "What a Laurel report might show": ["Qué podría mostrar un informe Laurel", "O que uma denúncia Laurel poderia mostrar"],
    "These are invented examples for layout review, not user submissions, evidence, accusations, or real profiles.": [
      "Son ejemplos inventados para revisar el diseño; no son envíos de usuarios, evidencias, acusaciones ni perfiles reales.",
      "São exemplos inventados para revisar o layout; não são envios de usuários, evidências, acusações ou perfis reais."
    ],
    "Fictional worker · unclaimed mini-profile": ["Trabajador ficticio · miniperfil sin reclamar", "Trabalhador fictício · miniperfil não reivindicado"],
    "Example: project scope changed late": ["Ejemplo: el alcance del proyecto cambió tarde", "Exemplo: o escopo do projeto mudou perto do prazo"],
    "Type:": ["Tipo:", "Tipo:"],
    "First-person experience · fictional and uncorroborated": ["Relato en primera persona · ficticio y sin corroboración", "Relato em primeira pessoa · fictício e sem corroboração"],
    "“The work plan changed close to the handoff, which made it harder to schedule the next steps.”": [
      "«El plan de trabajo cambió poco antes de la entrega, lo que dificultó programar los siguientes pasos».",
      "“O plano de trabalho mudou pouco antes da entrega, o que dificultou o planejamento das próximas etapas.”"
    ],
    "Subject identity: not verified · Report truth: not established": ["Identidad del sujeto: sin verificar · Veracidad del informe: no establecida", "Identidade do sujeito: não verificada · Veracidade da denúncia: não estabelecida"],
    "No in-Laurel subject reply is shown for an unclaimed profile in the proposed model. This mock does not prevent correction or safety reports.": [
      "En el modelo propuesto, un perfil sin reclamar no muestra respuestas del sujeto dentro de Laurel. Esta maqueta no impide solicitar correcciones ni reportar problemas de seguridad.",
      "No modelo proposto, um perfil não reivindicado não exibe respostas do sujeito dentro do Laurel. Esta simulação não impede solicitações de correção nem denúncias de segurança."
    ],
    "Fictional business · unclaimed mini-profile": ["Empresa ficticia · miniperfil sin reclamar", "Empresa fictícia · miniperfil não reivindicado"],
    "Example: unclear service brief": ["Ejemplo: descripción del servicio poco clara", "Exemplo: descrição do serviço pouco clara"],
    "Opinion about a fictional interaction · not independently corroborated": ["Opinión sobre una interacción ficticia · sin corroboración independiente", "Opinião sobre uma interação fictícia · sem corroboração independente"],
    "“A written scope would have made the service expectations easier to understand.”": [
      "«Un alcance por escrito habría facilitado entender las expectativas del servicio».",
      "“Um escopo por escrito teria facilitado a compreensão das expectativas do serviço.”"
    ],
    "A future report would need context and a fair review path. No report or profile can be created through this page.": [
      "Un informe futuro necesitaría contexto y un proceso de revisión justo. Esta página no permite crear informes ni perfiles.",
      "Uma denúncia futura precisaria de contexto e de um processo de análise justo. Esta página não permite criar denúncias ou perfis."
    ],
    "Pseudonymous participation · future concept": ["Participación con seudónimo · concepto futuro", "Participação pseudônima · conceito futuro"],
    "Verification is not a promise of anonymity.": ["La verificación no garantiza el anonimato.", "A verificação não garante anonimato."],
    "A future design might allow a verified contributor to appear under a public pseudonym. The service would still need to minimize and protect any retained identity data, define access and retention, and explain applicable disclosure and safety exceptions. None of that exists here.": [
      "Un diseño futuro podría permitir que una persona cuya identidad se haya verificado aparezca con un seudónimo público. Aun así, el servicio tendría que minimizar y proteger los datos de identidad que conserve, definir quién accede a ellos y durante cuánto tiempo, y explicar las excepciones legales y de seguridad aplicables. Nada de eso existe aquí.",
      "Um projeto futuro poderia permitir que uma pessoa com identidade verificada aparecesse usando um pseudônimo público. Ainda assim, o serviço precisaria minimizar e proteger os dados de identidade retidos, definir acesso e prazo de retenção e explicar as exceções legais e de segurança aplicáveis. Nada disso existe aqui."
    ],
    "Subject responses · future concept": ["Respuestas del sujeto · concepto futuro", "Respostas do sujeito · conceito futuro"],
    "Replies do not replace correction.": ["Responder no sustituye la corrección.", "Responder não substitui a correção."],
    "The requested design allows a subject to reply inside Laurel only through a verified subject profile. Separate correction, mistaken-identity, privacy, safety, and appeal routes must remain available, including for unclaimed profiles. No route is currently operational.": [
      "El diseño solicitado permite que un sujeto responda dentro de Laurel únicamente mediante un perfil verificado. Deben seguir disponibles vías independientes para solicitar correcciones, denunciar una identidad equivocada o plantear problemas de privacidad, seguridad y apelación, incluso en perfiles sin reclamar. Actualmente no hay ningún proceso operativo.",
      "O projeto solicitado permite que o sujeito responda dentro do Laurel somente por meio de um perfil verificado. Devem continuar disponíveis canais separados para solicitar correções, denunciar identidade equivocada ou relatar questões de privacidade, segurança e recurso, inclusive em perfis não reivindicados. Atualmente, nenhum canal está operacional."
    ],
    "Before any real launch": ["Antes de un lanzamiento real", "Antes de qualquer lançamento real"],
    "Portfolios · a wall of work": ["Portafolios · un muro de trabajos", "Portfólios · um mural de trabalhos"],
    "01 · Evidence": ["01 · Evidencias", "01 · Evidências"],
    "02 · Laurel wall": ["02 · Muro Laurel", "02 · Mural Laurel"],
    "03 · Choice & correction": ["03 · Elección y corrección", "03 · Escolha e correção"],
    "Laurel would need qualified legal, privacy, security, and operational review; human moderation; narrowly scoped verification; a fair response and appeal process; and clear retention/removal rules. The concept does not promise that claims are true, that content can never be removed, or that any contributor has legal immunity. Veritas Core content review would not automatically determine a person's reputation.": [
      "Antes de un lanzamiento real, Laurel necesitaría revisión jurídica, de privacidad, seguridad y operaciones por especialistas; moderación humana; verificaciones de alcance limitado; un proceso justo de respuesta y apelación; y reglas claras de conservación y eliminación. El concepto no garantiza que las afirmaciones sean ciertas, que el contenido nunca pueda eliminarse ni que quienes participan tengan inmunidad legal. La revisión de contenido de Veritas Core no determinaría automáticamente la reputación de una persona.",
      "Antes de um lançamento real, Laurel precisaria de análise jurídica, de privacidade, segurança e operação por profissionais qualificados; moderação humana; verificações de escopo limitado; um processo justo de resposta e recurso; e regras claras de retenção e remoção. O conceito não garante que as alegações sejam verdadeiras, que o conteúdo nunca possa ser removido ou que qualquer participante tenha imunidade jurídica. A análise de conteúdo do Veritas Core não determinaria automaticamente a reputação de uma pessoa."
    ],
    "Let every worker show the work behind their experience.": ["Que cada trabajador pueda mostrar el trabajo detrás de su experiencia.", "Permita que cada trabalhador mostre o trabalho por trás de sua experiência."],
    "A portfolio lives inside a Workars profile. The same profile can be discovered through Industries; its shared Laurel wall gathers comments and reviews connected to work. Each comment or review on that wall is called a Laurel.": [
      "El portafolio forma parte de un perfil de Workars. El mismo perfil se puede encontrar en Industrias; su muro Laurel compartido reúne comentarios y reseñas relacionados con el trabajo. Cada comentario o reseña de ese muro se llama Laurel.",
      "O portfólio fica dentro de um perfil da Workars. O mesmo perfil pode ser encontrado em Indústrias; seu mural Laurel compartilhado reúne comentários e avaliações relacionados ao trabalho. Cada comentário ou avaliação desse mural é chamado de Laurel."
    ],
    "One item per piece of work": ["Un elemento por cada trabajo", "Um item para cada trabalho"],
    "Workers could add authorized proof such as a deliverable excerpt, project description, credential, or outcome, with dates and role clearly described.": [
      "Los trabajadores podrían añadir pruebas autorizadas, como un fragmento de un entregable, la descripción de un proyecto, una credencial o un resultado, indicando claramente las fechas y su función.",
      "Os trabalhadores poderiam adicionar evidências autorizadas, como um trecho de uma entrega, a descrição de um projeto, uma credencial ou um resultado, com datas e função claramente descritas."
    ],
    "One shared wall on the profile": ["Un muro compartido en el perfil", "Um mural compartilhado no perfil"],
    "Each comment or review is a Laurel linked to a relevant work interaction. A reviewer’s role and the limits of any verification should be clear; the profile and wall are concepts, not active accounts.": [
      "Cada comentario o reseña es un Laurel vinculado a una interacción laboral pertinente. La función de quien reseña y los límites de cualquier verificación deben quedar claros; el perfil y el muro son conceptos, no cuentas activas.",
      "Cada comentário ou avaliação é um Laurel vinculado a uma interação de trabalho relevante. A função de quem avalia e os limites de qualquer verificação devem estar claros; o perfil e o mural são conceitos, não contas ativas."
    ],
    "Respect permissions and privacy": ["Respeta los permisos y la privacidad", "Respeite as permissões e a privacidade"],
    "Workers need control over what they share, a way to correct factual errors, and protections against exposing client-confidential material or sensitive personal data.": [
      "Los trabajadores necesitan controlar lo que comparten, poder corregir errores de hecho y contar con protección para no exponer material confidencial de clientes ni datos personales sensibles.",
      "Os trabalhadores precisam controlar o que compartilham, ter meios para corrigir erros factuais e contar com proteção contra a exposição de material confidencial de clientes ou dados pessoais sensíveis."
    ],
    "Illustrative examples": ["Ejemplos ilustrativos", "Exemplos ilustrativos"],
    "Work can look different across industries.": ["El trabajo puede ser distinto en cada sector.", "O trabalho pode ser diferente em cada área."],
    "These examples show how opportunity descriptions might be structured. They are not listings, offers, or market research.": [
      "Estos ejemplos muestran cómo podrían organizarse las descripciones de oportunidades. No son ofertas publicadas, propuestas de empleo ni estudios de mercado.",
      "Estes exemplos mostram como as descrições de oportunidades poderiam ser organizadas. Não são vagas, ofertas ou pesquisas de mercado."
    ],
    "Technology · example only": ["Tecnología · solo ejemplo", "Tecnologia · apenas exemplo"],
    "Prototype usability review": ["Revisión de usabilidad de un prototipo", "Análise de usabilidade de um protótipo"],
    "Illustrative scope: review a sample interface and document usability observations. No project is open.": [
      "Alcance ilustrativo: revisar una interfaz de muestra y documentar observaciones de usabilidad. No hay ningún proyecto abierto.",
      "Escopo ilustrativo: analisar uma interface de exemplo e documentar observações de usabilidade. Não há projeto aberto."
    ],
    "Professional services · example only": ["Servicios profesionales · solo ejemplo", "Serviços profissionais · apenas exemplo"],
    "Operations process map": ["Mapa de procesos operativos", "Mapeamento de processos operacionais"],
    "Illustrative scope: map a fictional team's intake process and suggest clear handoffs. No client is seeking this service.": [
      "Alcance ilustrativo: mapear el proceso de recepción de solicitudes de un equipo ficticio y proponer traspasos claros. Ningún cliente busca este servicio.",
      "Escopo ilustrativo: mapear o processo de recebimento de demandas de uma equipe fictícia e sugerir transições claras. Nenhum cliente está procurando esse serviço."
    ],
    "Skilled trades · example only": ["Oficios especializados · solo ejemplo", "Ofícios especializados · apenas exemplo"],
    "Equipment maintenance plan": ["Plan de mantenimiento de equipos", "Plano de manutenção de equipamentos"],
    "Illustrative scope: prepare a generic maintenance checklist for a fictional small workshop. No real site or equipment is involved.": [
      "Alcance ilustrativo: preparar una lista genérica de mantenimiento para un pequeño taller ficticio. No se trata de un lugar ni de equipos reales.",
      "Escopo ilustrativo: preparar uma lista genérica de manutenção para uma pequena oficina fictícia. Não envolve local ou equipamento real."
    ],
    "Local services · example only": ["Servicios locales · solo ejemplo", "Serviços locais · apenas exemplo"],
    "Community event support": ["Apoyo para un evento comunitario", "Apoio a um evento comunitário"],
    "Illustrative scope: draft a sample run-of-show and volunteer handoff plan. No event is scheduled.": [
      "Alcance ilustrativo: redactar un programa de muestra y un plan de coordinación de voluntariado. No hay ningún evento programado.",
      "Escopo ilustrativo: elaborar uma programação de exemplo e um plano de transição entre voluntários. Não há evento agendado."
    ],
    "Education · example only": ["Educación · solo ejemplo", "Educação · apenas exemplo"],
    "Beginner learning materials": ["Materiales de aprendizaje inicial", "Materiais introdutórios de aprendizagem"],
    "Illustrative scope: organize an introductory lesson outline and practice exercise. No learner records are used.": [
      "Alcance ilustrativo: organizar el esquema de una lección introductoria y un ejercicio práctico. No se utilizan registros de estudiantes.",
      "Escopo ilustrativo: organizar um roteiro de aula introdutória e um exercício prático. Nenhum registro de estudante é usado."
    ],
    "Creative practice · example only": ["Práctica creativa · solo ejemplo", "Prática criativa · apenas exemplo"],
    "Visual identity exploration": ["Exploración de identidad visual", "Exploração de identidade visual"],
    "Illustrative scope: create a fictional moodboard and explain the design decisions. This is one industry example among many.": [
      "Alcance ilustrativo: crear un tablero de inspiración ficticio y explicar las decisiones de diseño. Es solo un ejemplo entre muchos sectores.",
      "Escopo ilustrativo: criar um painel de referências fictício e explicar as decisões de design. Este é apenas um exemplo entre muitas áreas."
    ],
    "Sample worker profile · fictional": ["Perfil de trabajador de ejemplo · ficticio", "Perfil de trabalhador de exemplo · fictício"],
    "Portfolio wall · sample data": ["Muro de portafolio · datos de ejemplo", "Mural de portfólio · dados de exemplo"],
    "Work, with its own context": ["El trabajo, con su propio contexto", "Trabalho com contexto próprio"],
    "This same Workars profile can be discovered through Industries or Portfolios. Its shared Laurel wall holds comments and reviews connected to work; each one is a Laurel, not a separate account.": [
      "Este mismo perfil de Workars se puede encontrar en Industrias o Portafolios. Su muro Laurel compartido reúne comentarios y reseñas vinculados al trabajo; cada uno es un Laurel, no una cuenta separada de Laurel.",
      "Este mesmo perfil da Workars pode ser encontrado em Indústrias ou Portfólios. Seu mural Laurel compartilhado reúne comentários e avaliações relacionados ao trabalho; cada um é um Laurel, não uma conta separada do Laurel."
    ],
    "Technology · fictional example": ["Tecnología · ejemplo ficticio", "Tecnologia · exemplo fictício"],
    "Small business scheduling prototype": ["Prototipo de agenda para una pequeña empresa", "Protótipo de agenda para uma pequena empresa"],
    "Role:": ["Función:", "Função:"],
    "Interface prototyping ·": ["Prototipado de interfaces ·", "Prototipagem de interfaces ·"],
    "Period:": ["Periodo:", "Período:"],
    "Example only": ["Solo ejemplo", "Apenas exemplo"],
    "Evidence shared": ["Evidencia compartida", "Evidência compartilhada"],
    "Placeholder description of a screen-flow prototype. No client material is included.": [
      "Descripción de marcador de posición de un prototipo de flujo de pantallas. No incluye material de clientes.",
      "Descrição provisória de um protótipo de fluxo de telas. Não inclui material de clientes."
    ],
    "Local services · fictional example": ["Servicios locales · ejemplo ficticio", "Serviços locais · exemplo fictício"],
    "Community event coordination": ["Coordinación de un evento comunitario", "Coordenação de evento comunitário"],
    "Operations support ·": ["Apoyo operativo ·", "Suporte operacional ·"],
    "Placeholder checklist and public-facing event plan. No personal or venue details are shown.": [
      "Lista de verificación y plan de evento público de marcador de posición. No se muestran datos personales ni del lugar.",
      "Lista de verificação e plano de evento aberto ao público, usados como exemplo. Nenhum dado pessoal ou do local é exibido."
    ],
    "Education · fictional example": ["Educación · ejemplo ficticio", "Educação · exemplo fictício"],
    "Introductory spreadsheet workshop": ["Taller introductorio de hojas de cálculo", "Oficina introdutória de planilhas"],
    "Learning materials support ·": ["Apoyo para materiales de aprendizaje ·", "Apoio a materiais de aprendizagem ·"],
    "Placeholder lesson outline and sample exercise, without learner records or outcomes.": [
      "Esquema de lección y ejercicio de muestra usados como ejemplo, sin registros ni resultados de estudiantes.",
      "Roteiro de aula e exercício de exemplo, sem registros ou resultados de estudantes."
    ],
    "Shared Workars profile wall": ["Muro compartido del perfil de Workars", "Mural compartilhado do perfil da Workars"],
    "Laurel wall": ["Muro de Laureles · muro Laurel", "Mural de Laureles · mural Laurel"],
    "Fictional demo only": ["Solo demostración ficticia", "Apenas demonstração fictícia"],
    "Every comment or review shown here is a Laurel. These sample entries are fictional and attached to example work; this wall cannot accept or publish posts.": [
      "Cada comentario o reseña que se muestra aquí es un Laurel. Estas entradas de ejemplo son ficticias y están vinculadas a trabajos ilustrativos; este muro no puede recibir ni publicar contenido.",
      "Cada comentário ou avaliação exibido aqui é um Laurel. Estas entradas são fictícias e estão vinculadas a trabalhos de exemplo; este mural não pode receber nem publicar conteúdo."
    ],
    "Positive Laurel": ["Laurel positivo", "Laurel positivo"],
    "Fictional client · not a real review": ["Cliente ficticio · no es una reseña real", "Cliente fictício · não é uma avaliação real"],
    "“The handoff made the next steps easier to understand.”": [
      "«La entrega facilitó entender los siguientes pasos».",
      "“A transição facilitou a compreensão das próximas etapas.”"
    ],
    "Neutral Laurel": ["Laurel neutral", "Laurel neutro"],
    "Fictional organizer · not a real review": ["Organizador ficticio · no es una reseña real", "Organizador fictício · não é uma avaliação real"],
    "“The schedule shifted by a day; the update was clear.”": [
      "«El cronograma se movió un día; la actualización fue clara».",
      "“O cronograma mudou em um dia; a atualização foi clara.”"
    ],
    "Negative Laurel": ["Laurel negativo", "Laurel negativo"],
    "Fictional employer · not a real review": ["Empleador ficticio · no es una reseña real", "Empregador fictício · não é uma avaliação real"],
    "Operations and digital support · Profile type not specified · Not verified": [
      "Operaciones y soporte digital · Demostración ficticia · Tipo de perfil no especificado · Sin verificar",
      "Operações e suporte digital · Demonstração fictícia · Tipo de perfil não especificado · Não verificado"
    ],
    "Operations support · Not verified": [
      "Apoyo operativo · Demostración ficticia · Sin verificar",
      "Suporte operacional · Demonstração fictícia · Não verificado"
    ],
    "Project coordination · Not verified": [
      "Coordinación de proyectos · Demostración ficticia · Sin verificar",
      "Coordenação de projetos · Demonstração fictícia · Não verificado"
    ],
    "Digital support · Not verified": [
      "Soporte digital · Demostración ficticia · Sin verificar",
      "Suporte digital · Demonstração fictícia · Não verificado"
    ],
    "Institution / entity · Not verified": [
      "Institución / entidad · Demostración ficticia · Sin verificar",
      "Instituição / entidade · Demonstração fictícia · Não verificada"
    ],
    "“I needed the scope clarified before the handoff.”": [
      "«Necesitaba que aclararan el alcance antes de la entrega».",
      "“Eu precisava que o escopo fosse esclarecido antes da entrega.”"
    ],
    "Profile information · demo": ["Información del perfil · demostración", "Informações do perfil · demonstração"],
    "Representation is explicit": ["La representación es explícita", "A representação é explícita"],
    "Choose a fictional profile type": ["Elige un tipo de perfil ficticio", "Escolha um tipo de perfil fictício"],
    "Not specified / neutral": ["No especificado / neutral", "Não especificado / neutro"],
    "Man": ["Hombre · ejemplo ficticio", "Homem · exemplo fictício"],
    "Woman": ["Mujer · ejemplo ficticio", "Mulher · exemplo fictício"],
    "Non-binary": ["Persona no binaria · ejemplo ficticio", "Pessoa não binária · exemplo fictício"],
    "Institution / entity": ["Institución / entidad · ejemplo ficticio", "Instituição / entidade · exemplo fictício"],
    "The type is chosen for this illustration, never inferred from a name or appearance. The selector only changes local demo content.": [
      "El tipo se elige para esta ilustración y nunca se infiere a partir del nombre o la apariencia. El selector solo cambia el contenido local de la demostración.",
      "O tipo é escolhido para esta ilustração, nunca inferido pelo nome ou pela aparência. O seletor altera apenas o conteúdo local da demonstração."
    ],
    "The pendant and leaves reflect only the number and labels of these fictional entries. No scoring formula, threshold, or Aura Trust Points (ATP) is defined or calculated.": [
      "El colgante y las hojas solo reflejan la cantidad y las etiquetas de estas entradas ficticias. No se define ni calcula ninguna fórmula de puntuación, umbral o Aura Trust Points (ATP).",
      "O pingente e as folhas refletem apenas a quantidade e os rótulos destas entradas fictícias. Nenhuma fórmula de pontuação, limite ou Aura Trust Points (ATP) é definida ou calculada."
    ],
    "Laurels": ["Laureles", "Laureles"],
    "Aura": ["Aura", "Aura"],
    "No score in this demo": ["Esta demostración no muestra puntuación", "Esta demonstração não exibe pontuação"],
    "Aura Trust is a proposed work-context tool. Aura Trust Points (ATP) are planned to summarize checkable evidence tied to work and experience. No criteria, formula, or point values are approved or implemented; this demo has no score. Any future signal needs a source, scope, date, limits, human review, and a correction path.": [
      "Aura Trust es una herramienta propuesta para aportar contexto laboral. Se propone que Aura Trust Points (ATP) resuma evidencias verificables relacionadas con el trabajo y la experiencia. No se han aprobado ni implementado criterios, fórmulas o valores de puntos; esta demostración no muestra puntuación. Toda señal futura necesitaría una fuente, alcance, fecha, límites, revisión humana y una vía de corrección.",
      "Aura Trust é uma ferramenta proposta para contextualizar o trabalho. A proposta é que Aura Trust Points (ATP) resuma evidências verificáveis relacionadas ao trabalho e à experiência. Não foram aprovados nem implementados critérios, fórmulas ou valores de pontos; esta demonstração não exibe pontuação. Todo sinal futuro precisaria de fonte, escopo, data, limites, análise humana e um canal de correção."
    ],
    "Examples are not verified": ["Los ejemplos no están verificados", "Os exemplos não foram verificados"],
    "Comments are fictional placeholders": ["Los comentarios son marcadores ficticios", "Os comentários são exemplos fictícios"],
    "Evidence must be authorized before sharing": ["Se debe contar con autorización antes de compartir evidencias", "É necessário ter autorização antes de compartilhar evidências"],
    "Designed for every field": ["Diseñado para todos los sectores", "Projetado para todas as áreas"],
    "Workers could present relevant project evidence whether their work is digital, creative, hands-on, local, professional, or community-based.": [
      "Los trabajadores podrían presentar evidencias pertinentes de sus proyectos, ya sea que su labor sea digital, creativa, práctica, local, profesional o comunitaria.",
      "Os trabalhadores poderiam apresentar evidências relevantes de seus projetos, seja em trabalhos digitais, criativos, práticos, locais, profissionais ou comunitários."
    ],
    "Operations and digital support · Not verified": [
      "Operaciones y soporte digital · Demostración ficticia · Sin verificar",
      "Operações e suporte digital · Demonstração fictícia · Não verificado"
    ],
    "Fictional worker example": ["Trabajador ficticio de ejemplo", "Trabalhador fictício de exemplo"],
    "Fictional organization example": ["Organización ficticia de ejemplo", "Organização fictícia de exemplo"],
    "Not specified / neutral · generic demo statuette": ["No especificado / neutral · estatuilla genérica de demostración", "Não especificado / neutro · estatueta genérica de demonstração"],
    "Man · explicitly selected fictional example": ["Hombre · ejemplo ficticio seleccionado explícitamente", "Homem · exemplo fictício selecionado explicitamente"],
    "Woman · explicitly selected fictional example": ["Mujer · ejemplo ficticio seleccionado explícitamente", "Mulher · exemplo fictício selecionado explicitamente"],
    "Non-binary · explicitly selected fictional example": ["Persona no binaria · ejemplo ficticio seleccionado explícitamente", "Pessoa não binária · exemplo fictício selecionado explicitamente"],
    "not specified, neutral representation": ["representación neutral, sin especificar", "representação neutra, não especificada"],
    "man, explicitly selected for this fictional demo": ["hombre, seleccionado explícitamente para esta demostración ficticia", "homem, selecionado explicitamente para esta demonstração fictícia"],
    "woman, explicitly selected for this fictional demo": ["mujer, seleccionada explícitamente para esta demostración ficticia", "mulher, selecionada explicitamente para esta demonstração fictícia"],
    "non-binary, explicitly selected for this fictional demo": ["persona no binaria, seleccionada explícitamente para esta demostración ficticia", "pessoa não binária, selecionada explicitamente para esta demonstração fictícia"],
    "institution or entity, explicitly selected for this fictional demo": ["institución o entidad, seleccionada explícitamente para esta demostración ficticia", "instituição ou entidade, selecionada explicitamente para esta demonstração fictícia"],
    "Fictional client": ["Cliente ficticio", "Cliente fictício"],
    "Fictional organizer": ["Organizador ficticio", "Organizador fictício"],
    "Fictional employer": ["Empleador ficticio", "Empregador fictício"],
    "The schedule shifted by a day; the update was clear.": ["El cronograma se movió un día; la actualización fue clara.", "O cronograma mudou em um dia; a atualização foi clara."],
    "Example customer-support workflow": ["Flujo de atención al cliente de ejemplo", "Fluxo de atendimento ao cliente de exemplo"],
    "Fictional local service project": ["Proyecto ficticio de servicio local", "Projeto fictício de serviço local"],
    "not a real review": ["no es una reseña real", "não é uma avaliação real"],
    "fictional demo · not a real review": ["demostración ficticia · no es una reseña real", "demonstração fictícia · não é uma avaliação real"],
    "fictional Laurel": ["Laurel ficticio", "Laurel fictício"],
    "fictional Laurels": ["Laureles ficticios", "Laureles fictícios"],
    "{count} fictional Laurels": ["{count} Laureles ficticios", "{count} Laureles fictícios"],
    "{positive} · {neutral} · {negative}": [
      "{positive} · {neutral} · {negative}",
      "{positive} · {neutral} · {negative}"
    ],
    "Demo only: {count} fictional Laurels; {positive} positive, {neutral} neutral, {negative} negative. No Laurel score or ATP is calculated.": [
      "Solo demostración: {count} Laureles ficticios; {positive}, {neutral} y {negative}. No se calcula ninguna puntuación de Laurel ni de ATP.",
      "Apenas demonstração: {count} Laureles fictícios; {positive}, {neutral} e {negative}. Não se calcula nenhuma pontuação de Laurel nem de ATP."
    ],
    "Generic demonstration statuette; profile type is {type}. Type is explicitly selected, not inferred.": [
      "Estatuilla genérica de demostración; el tipo de perfil elegido es {type}, sin inferencias.",
      "Estatueta genérica de demonstração; o tipo de perfil escolhido é {type}, sem inferências."
    ],
    "Neutral / not specified · generic demo statuette": ["Neutral / no especificado · estatuilla genérica de demostración", "Neutro / não especificado · estatueta genérica de demonstração"],
    "1 positive · 1 neutral · 1 negative fictional Laurel": ["1 Laurel positivo · 1 neutral · 1 negativo, todos ficticios", "1 Laurel positivo · 1 neutro · 1 negativo, todos fictícios"],
    "Fictional Laurel examples": ["Ejemplos ficticios de Laurels", "Exemplos fictícios de Laurels"],
    "Neutral statuette for a fictional profile": ["Estatuilla neutral para un perfil ficticio", "Estatueta neutra para um perfil fictício"],
    "Fictional Laurel count": ["Cantidad ficticia de Laureles", "Quantidade fictícia de Laureles"],
    "Aura score: no score in this demo. Open Aura Trust information.": [
      "Puntuación de Aura: esta demostración no muestra puntuación. Abre la información de Aura Trust.",
      "Pontuação do Aura: esta demonstração não exibe pontuação. Abra as informações do Aura Trust."
    ],
    "Aura Trust and ATP information": ["Información sobre Aura Trust y ATP", "Informações sobre Aura Trust e ATP"],
    "Proposed product relationship, not a confirmed legal structure": [
      "Relación propuesta entre productos; no es una estructura jurídica confirmada",
      "Relação proposta entre produtos; não é uma estrutura jurídica confirmada"
    ],
    "Proposed company structure": ["Estructura empresarial propuesta", "Estrutura empresarial proposta"],
    "Workars.com | Work with context": ["Workars.com | Trabajo con contexto", "Workars.com | Trabalho com contexto"],
    "Workars.com | Industries": ["Workars.com | Industrias — sectores de trabajo", "Workars.com | Indústrias — áreas de trabalho"],
    "Workars.com | Portfolios": ["Workars.com | Portafolios — portafolios de trabajo", "Workars.com | Portfólios — portfólios de trabalho"],
    "Workars.com | Sample profile and Laurel wall": ["Workars.com | Perfil de ejemplo y muro Laurel", "Workars.com | Perfil de exemplo e mural Laurel"],
    "Workars.com | Example opportunities": ["Workars.com | Oportunidades de ejemplo", "Workars.com | Oportunidades de exemplo"],
    "Aura | Workars.com": ["Aura | Workars.com — contexto laboral", "Aura | Workars.com — contexto de trabalho"],
    "Laurel | Workars.com": ["Laurel | Workars.com — experiencias laborales", "Laurel | Workars.com — experiências de trabalho"],
    "Workars.com is a static concept for discovering work across industries and showing project-based portfolios.": [
      "Workars.com es un concepto estático para descubrir trabajo en distintos sectores y mostrar portafolios organizados por proyectos.",
      "Workars.com é um conceito estático para descobrir trabalho em diferentes áreas e apresentar portfólios organizados por projeto."
    ],
    "Explore industry paths in the Workars.com concept prototype.": [
      "Explora áreas laborales en el prototipo conceptual de Workars.com.",
      "Explore áreas de trabalho no protótipo conceitual da Workars.com."
    ],
    "A project-by-project portfolio wall concept for workers across industries.": [
      "Un concepto de muro de portafolios, organizado por proyectos, para trabajadores de distintos sectores.",
      "Um conceito de mural de portfólios organizado por projeto para trabalhadores de diferentes áreas."
    ],
    "Laurel is a static shared wall inside Workars profiles. Examples are fictional; no reports or verification are active.": [
      "Laurel es un muro compartido estático dentro de los perfiles de Workars. Los ejemplos son ficticios; no hay informes ni verificaciones activos.",
      "Laurel é um mural compartilhado estático dentro dos perfis da Workars. Os exemplos são fictícios; não há denúncias nem verificações ativas."
    ],
    "Fictional Workars profile showing a shared Laurel wall, explicit demo identity types, and fictional sentiment counts.": [
      "Perfil ficticio de Workars que muestra un muro Laurel compartido, tipos de identidad de demostración elegidos explícitamente y recuentos ficticios de opiniones.",
      "Perfil fictício da Workars que mostra um mural Laurel compartilhado, tipos de identidade de demonstração explicitamente escolhidos e contagens fictícias de opiniões."
    ],
    "Fictional work examples across industries for the Workars.com static concept.": [
      "Ejemplos ficticios de trabajo en distintos sectores para el concepto estático de Workars.com.",
      "Exemplos fictícios de trabalho em diferentes áreas para o conceito estático da Workars.com."
    ],
    "A solution in 24 hours": ["Una solución en 24 horas", "Uma solução em 24 horas"],
    "Employers and workers can aim to find a solution on Workars within 24 hours. The day after an informed decision (booking an appointment, hiring or having hired), the background turns brighter to celebrate it. The background color is a demo estimate of the weather and air quality at your location (browser location, or approximate by IP); see Privacy for details.": [
      "Empleadores y trabajadores pueden aspirar a encontrar una solución en Workars en 24 horas. Al día siguiente de una decisión informada (agendar una cita, contratar o haber contratado), el fondo se vuelve más luminoso para celebrarla. El color del fondo es una estimación de demostración del clima y la calidad del aire en tu ubicación (la del navegador, o aproximada por IP); consulta Privacidad para más detalles.",
      "Empregadores e trabalhadores podem buscar uma solução na Workars em 24 horas. No dia seguinte a uma decisão informada (agendar uma consulta, contratar ou ter contratado), o fundo fica mais luminoso para celebrar. A cor do fundo é uma estimativa de demonstração do clima e da qualidade do ar na sua localização (a do navegador ou aproximada por IP); consulte Privacidade para mais detalhes."
    ],
    "Goal, not a guarantee: there are no live opportunities, accounts or hiring yet.": ["Meta, no garantía: todavía no hay oportunidades activas, cuentas ni contratación.", "Meta, não garantia: ainda não há oportunidades ativas, contas nem contratação."]
  };

  const metadata = {
    "product-overview.html": {
      title: ["Resumen del producto | Workars.com", "Visão geral do produto | Workars.com"],
      description: ["Resumen del producto Workars.com: concepto, Laurel, Aura Trust, estructura propuesta, estado y límites.", "Visão geral do produto Workars.com: conceito, Laurel, Aura Trust, estrutura proposta, status e limites."]
    },
    "privacy.html": {
      title: ["Privacidad | Workars.com", "Privacidade | Workars.com"],
      description: ["Borrador de planificación del aviso de privacidad de Workars. No es un servicio activo ni asesoría legal.", "Rascunho de planejamento do aviso de privacidade da Workars. Não é um serviço ativo nem aconselhamento jurídico."]
    },
    "terms.html": {
      title: ["Términos | Workars.com", "Termos | Workars.com"],
      description: ["Borrador de planificación de los términos de Workars. No es asesoría legal ni un acuerdo vinculante.", "Rascunho de planejamento dos termos da Workars. Não é aconselhamento jurídico nem um acordo vinculante."]
    },
    "index.html": {
      title: ["Workars.com | Trabajo con contexto", "Workars.com | Trabalho com contexto"],
      description: [
        "Workars.com es un concepto estático para descubrir trabajo en distintos sectores y mostrar portafolios organizados por proyectos.",
        "Workars.com é um conceito estático para descobrir trabalho em diferentes áreas e apresentar portfólios organizados por projeto."
      ]
    },
    "industries.html": {
      title: ["Workars.com | Industries — sectores de trabajo", "Workars.com | Industries — áreas de trabalho"],
      description: ["Explora áreas laborales en el prototipo conceptual de Workars.com.", "Explore áreas de trabalho no protótipo conceitual da Workars.com."]
    },
    "portfolios.html": {
      title: ["Workars.com | Portfolios — portafolios de trabajo", "Workars.com | Portfolios — portfólios de trabalho"],
      description: ["Un concepto de muro de portafolios, organizado por proyectos, para trabajadores de distintos sectores.", "Um conceito de mural de portfólios organizado por projeto para trabalhadores de diferentes áreas."]
    },
    "laurel.html": {
      title: ["Laurel | Workars.com — experiencias laborales", "Laurel | Workars.com — experiências de trabalho"],
      description: ["Laurel es un muro compartido estático dentro de los perfiles de Workars. Los ejemplos son ficticios; no hay informes ni verificaciones activos.", "Laurel é um mural compartilhado estático dentro dos perfis da Workars. Os exemplos são fictícios; não há denúncias nem verificações ativas."]
    },
    "profile.html": {
      title: ["Workars.com | Perfil de ejemplo y muro Laurel", "Workars.com | Perfil de exemplo e mural Laurel"],
      description: ["Perfil ficticio de Workars que muestra un muro Laurel compartido, tipos de identidad de demostración elegidos explícitamente y recuentos ficticios de opiniones.", "Perfil fictício da Workars que mostra um mural Laurel compartilhado, tipos de identidade de demonstração explicitamente escolhidos e contagens fictícias de opiniões."]
    },
    "projects.html": {
      title: ["Workars.com | Oportunidades de ejemplo", "Workars.com | Oportunidades de exemplo"],
      description: ["Ejemplos ficticios de trabajo en distintos sectores para el concepto estático de Workars.com.", "Exemplos fictícios de trabalho em diferentes áreas para o conceito estático da Workars.com."]
    },
    "aura.html": {
      title: ["Aura | Workars.com — contexto laboral", "Aura | Workars.com — contexto de trabalho"],
      description: ["Aura Trust es un concepto propuesto por Workars para presentar evidencias contextualizadas y vinculadas al trabajo. No hay puntuación ni integración activas.", "Aura Trust é um conceito proposto pela Workars para apresentar evidências contextualizadas e relacionadas ao trabalho. Não há pontuação nem integração ativas."]
    }
  };

  const localeIndex = { en: -1, es: 0, pt: 1 };
  const supported = new Set(["en", "es", "pt"]);
  const params = new URLSearchParams(window.location.search);
  let language = params.get("lang");
  if (!supported.has(language)) {
    try {
      language = window.localStorage.getItem("workars-language");
    } catch {
      language = "en";
    }
  }
  if (!supported.has(language)) language = "en";

  function translate(text) {
    const entry = entries[text];
    return entry && language !== "en" ? entry[localeIndex[language]] : text;
  }

  function translatePage() {
    const langTag = language === "pt" ? "pt-BR" : language;
    document.documentElement.lang = langTag;
    window.workarsLanguage = language;
    window.workarsTranslateText = translate;

    const file = window.location.pathname.split("/").pop() || "index.html";
    const page = metadata[file];
    if (page) {
      if (language !== "en") document.title = page.title[localeIndex[language]];
      const description = document.querySelector('meta[name="description"]');
      if (description && language !== "en") {
        description.content = page.description[localeIndex[language]];
      }
    }

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (/^(SCRIPT|STYLE)$/.test(node.parentElement?.tagName || "")) continue;
      const raw = node.nodeValue;
      const content = raw.trim();
      const translated = translate(content);
      if (translated !== content) {
        const leading = raw.match(/^\s*/)[0];
        const trailing = raw.match(/\s*$/)[0];
        node.nodeValue = `${leading}${translated}${trailing}`;
      }
    }

    for (const element of document.body.querySelectorAll("[aria-label], [alt], [title], [placeholder]")) {
      for (const attribute of ["aria-label", "alt", "title", "placeholder"]) {
        const value = element.getAttribute(attribute);
        if (value) element.setAttribute(attribute, translate(value));
      }
    }

    const nav = document.querySelector(".container.nav");
    if (nav && !document.getElementById("workars-language")) {
      const wrapper = document.createElement("div");
      wrapper.className = "language-switcher workars-language-switcher";
      const label = document.createElement("label");
      label.htmlFor = "workars-language";
      label.textContent = translate("Language");
      const select = document.createElement("select");
      select.id = "workars-language";
      select.setAttribute("aria-label", label.textContent);
      for (const [value, text] of [["en", "English"], ["es", "Español"], ["pt", "Português"]]) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = text;
        select.append(option);
      }
      select.value = language;
      select.addEventListener("change", () => {
        language = select.value;
        try {
          window.localStorage.setItem("workars-language", language);
        } catch {
          // The URL remains the language source when storage is unavailable.
        }
        const next = new URL(window.location.href);
        next.searchParams.set("lang", language);
        window.location.assign(next.href);
      });
      wrapper.append(label, select);
      const actions = document.createElement("div");
      actions.className = "workars-nav-actions";
      const cta = nav.querySelector(".workars-nav-cta");
      if (cta) actions.append(cta);
      actions.append(wrapper);
      nav.append(actions);
    }

    for (const link of document.querySelectorAll("a[href]")) {
      const url = new URL(link.getAttribute("href"), window.location.href);
      if (url.origin !== window.location.origin) continue;
      if (/\.md$/i.test(url.pathname) && language !== "en") {
        url.pathname = url.pathname.replace(/\.md$/i, `.${language}.md`);
        url.search = "";
      } else if (/\.html$/i.test(url.pathname) || url.pathname.endsWith("/")) {
        if (language === "en") url.searchParams.delete("lang");
        else url.searchParams.set("lang", language);
      }
      link.setAttribute("href", `${url.pathname}${url.search}${url.hash}`);
    }
    window.dispatchEvent(new Event("workars:language-ready"));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", translatePage, { once: true });
  } else {
    translatePage();
  }
  window.addEventListener("workars:content-updated", translatePage);
})();

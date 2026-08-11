export interface FaqQuestion {
	question: string;
	answer: string;
	emails?: { label: string; email: string }[];
}

export interface FaqCategory {
	category: string;
	questions: FaqQuestion[];
}

export const faqCategories: FaqCategory[] = [
	{
		category: 'Servicios y Logística',
		questions: [
			{
				question: '¿Qué tipos de transporte ofrecen?',
				answer: 'En Jissen Global manejamos transporte aéreo, marítimo, terrestre y carga de proyecto, adaptándonos a las necesidades de cada cliente.',
			},
			{
				question: '¿Cuáles son los tiempos de entrega?',
				answer: 'Dependen del tipo de servicio y la ruta. Ofrecemos opciones Saver, Standard y Premium en transporte aéreo, así como envíos terrestres y marítimos con tiempos optimizados.',
			},
			{
				question: '¿Pueden manejar cargas urgentes?',
				answer: 'Sí, contamos con servicios exprés y prioritarios para garantizar entregas rápidas en envíos aéreos y terrestres.',
			},
			{
				question: '¿Tienen cobertura internacional?',
				answer: 'Sí, contamos con rutas comerciales estratégicas que conectan México con diversos puntos del mundo.',
			},
		],
	},
	{
		category: 'Documentación y Regulaciones',
		questions: [
			{
				question: '¿Qué documentos necesito para importar o exportar?',
				answer: 'Depende del tipo de mercancía y país de destino. Generalmente se requieren: Factura comercial, Lista de empaque, Documento de transporte (BL, AWB o carta porte), y Documentos de cumplimiento normativo. Si tienes dudas, nuestro equipo puede asesorarte.',
			},
			{
				question: '¿Manejan trámites aduanales?',
				answer: 'Sí, ofrecemos asesoría y gestión aduanal para agilizar el despacho de mercancía y evitar retrasos.',
			},
			{
				question: '¿Jissen Global se encarga del seguro de la mercancía?',
				answer: 'Podemos gestionar seguro de carga para proteger tu mercancía ante imprevistos durante el transporte.',
			},
		],
	},
	{
		category: 'Costos y Pagos',
		questions: [
			{
				question: '¿Cómo puedo cotizar un envío?',
				answer: 'Puedes enviarnos los detalles de tu carga a través de nuestro formulario de contacto o escribirnos a ventas@jissenglobal.com.',
			},
			{
				question: '¿Cuáles son las formas de pago?',
				answer: 'Aceptamos transferencias bancarias y pagos electrónicos. Para clientes con contrato, podemos ofrecer condiciones de pago flexibles.',
			},
		],
	},
	{
		category: 'Soporte y Seguimiento',
		questions: [
			{
				question: '¿Cómo puedo rastrear mi envío?',
				answer: 'Brindamos seguimiento en tiempo real y actualizaciones constantes. Puedes contactarnos directamente para conocer el estatus de tu carga.',
			},
			{
				question: '¿Cómo me comunico con atención al cliente?',
				answer: 'Puedes escribirnos a:',
				emails: [
					{ label: 'Operaciones', email: 'operativo@jissenglobal.com' },
					{ label: 'Ventas', email: 'ventas@jissenglobal.com' },
					{ label: 'Facturación', email: 'facturacion@jissenglobal.com' },
				],
			},
		],
	},
];


import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  // detect user language
  // learn more: https://github.com/i18next/i18next-browser-languageDetector
  .use(LanguageDetector)
  // pass the i18n instance to react-i18next.
  .use(initReactI18next)
  // init i18next
  // for all options read: https://www.i18next.com/overview/configuration-options
  .init({
    debug: true,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // not needed for react as it escapes by default
    },
    resources: {
      en: {
        translation: {
          Home: 'Home',
          About: 'About',
          Services: 'Services',
          Portfolio: 'Portfolio',
          Contact: 'Contact',
          'Toggle menu': 'Toggle menu',
          hero: {
            title: 'Transform Your Space with Luxury Renovation',
            subtitle: 'Premium craftsmanship and quality made simple. Jacksonville\'s trusted renovation experts.',
            primaryCTA: 'Get a Free Quote',
            secondaryCTA: 'View Our Work'
          },
          services: {
            title: 'Our Services',
            subtitle: 'Expert renovation solutions tailored to your needs',
            items: {
              'kitchen-remodeling': {
                title: 'Kitchen Remodeling',
                description: 'Transform your kitchen into a functional and beautiful space with custom cabinetry, modern appliances, and elegant finishes that reflect your style.'
              },
              'bathroom-renovation': {
                title: 'Bathroom Renovation',
                description: 'Create your dream bathroom with luxurious fixtures, spa-like features, and thoughtful design that combines comfort with sophistication.'
              },
              'full-home-renovation': {
                title: 'Full Home Renovation',
                description: 'Complete home transformations from concept to completion. We handle every detail to bring your vision of the perfect home to life.'
              },
              'interior-painting': {
                title: 'Interior Painting',
                description: 'Professional interior painting services with premium finishes. Refresh your space with expert color consultation and flawless application.'
              },
              'custom-carpentry': {
                title: 'Custom Carpentry',
                description: 'Handcrafted woodwork and custom carpentry solutions. From built-in shelving to custom trim, we create unique pieces that enhance your home.'
              },
              'commercial-renovation': {
                title: 'Commercial Renovation',
                description: 'Professional commercial renovation services for offices, retail spaces, and businesses. Minimize downtime while maximizing impact.'
              }
            }
          },
          cta: {
            title: 'Ready to Transform Your Space?',
            subtitle: 'Let\'s discuss your renovation project and bring your vision to life.',
            primaryButton: 'Get a Free Quote',
            secondaryButton: 'View Portfolio'
          },
          testimonials: {
            title: 'What Our Clients Say',
            subtitle: 'Trusted by homeowners across Jacksonville',
            items: {
              'testimonial-1': {
                text: 'Legacy Renova Design transformed our outdated kitchen into a stunning modern space. Their attention to detail and commitment to quality exceeded our expectations. Highly recommended!'
              },
              'testimonial-2': {
                text: 'Professional, reliable, and talented. They renovated our master bathroom and the results are incredible. The team was courteous and completed the project on time and within budget.'
              },
              'testimonial-3': {
                text: 'We hired Legacy Renova Design for a full home renovation and couldn\'t be happier. They listened to our vision and brought it to life with exceptional craftsmanship. True professionals!'
              },
              'testimonial-4': {
                text: 'From the initial consultation to the final walkthrough, everything was handled with professionalism. Our new kitchen is beautiful and functional. Thank you Legacy Renova Design!'
              },
              'testimonial-5': {
                text: 'The quality of work is outstanding. They renovated our guest bathroom and it looks like something out of a magazine. Very impressed with their work ethic and communication.'
              },
              'testimonial-6': {
                text: 'Exceptional service from start to finish. The team was professional, clean, and delivered exactly what they promised. Our home office renovation turned out better than we imagined.'
              }
            }
          },
          gallery: {
            title: 'Featured Projects',
            subtitle: 'Transforming spaces with precision and care',
            closeLightbox: 'Close lightbox'
          },
          projects: {
            items: {
              'modern-kitchen-jacksonville': {
                title: 'Modern Kitchen Renovation',
                category: 'Kitchen Remodeling'
              },
              'luxury-bathroom-remodel': {
                title: 'Luxury Master Bathroom',
                category: 'Bathroom Renovation'
              },
              'contemporary-living-room': {
                title: 'Contemporary Living Space',
                category: 'Full Home Renovation'
              },
              'elegant-kitchen-redesign': {
                title: 'Elegant Kitchen Redesign',
                category: 'Kitchen Remodeling'
              },
              'modern-bathroom-update': {
                title: 'Modern Bathroom Update',
                category: 'Bathroom Renovation'
              },
              'home-office-conversion': {
                title: 'Home Office Conversion',
                category: 'Full Home Renovation'
              },
              'outdoor-living-space': {
                title: 'Outdoor Living Space',
                category: 'Full Home Renovation'
              },
              'master-bedroom-suite': {
                title: 'Master Bedroom Suite',
                category: 'Full Home Renovation'
              },
              'guest-bathroom-refresh': {
                title: 'Guest Bathroom Refresh',
                category: 'Bathroom Renovation'
              }
            }
          }
        }
      },
      es: {
        translation: {
          Home: 'Inicio',
          About: 'Nosotros',
          Services: 'Servicios',
          Portfolio: 'Portafolio',
          Contact: 'Contacto',
          'Toggle menu': 'Alternar menú',
          hero: {
            title: 'Transforma Tu Espacio con Renovación de Lujo',
            subtitle: 'Artesanía de primera calidad y calidad simplificada. Los expertos en renovación de confianza de Jacksonville.',
            primaryCTA: 'Obtén una Cotización Gratis',
            secondaryCTA: 'Ver Nuestro Trabajo'
          },
          services: {
            title: 'Nuestros Servicios',
            subtitle: 'Soluciones expertas en renovación adaptadas a sus necesidades',
            items: {
              'kitchen-remodeling': {
                title: 'Remodelación de Cocina',
                description: 'Transforme su cocina en un espacio funcional y hermoso con gabinetes personalizados, electrodomésticos modernos y acabados elegantes que reflejan su estilo.'
              },
              'bathroom-renovation': {
                title: 'Renovación de Baño',
                description: 'Cree el baño de sus sueños con accesorios de lujo, características tipo spa y un diseño cuidado que combina comodidad con sofisticación.'
              },
              'full-home-renovation': {
                title: 'Renovación Completa del Hogar',
                description: 'Transformaciones completas del hogar desde el concepto hasta la finalización. Nos encargamos de cada detalle para hacer realidad su visión del hogar perfecto.'
              },
              'interior-painting': {
                title: 'Pintura de Interiores',
                description: 'Servicios profesionales de pintura de interiores con acabados de primera calidad. Renueve su espacio con una consulta de color experta y una aplicación impecable.'
              },
              'custom-carpentry': {
                title: 'Carpintería a Medida',
                description: 'Soluciones de carpintería y ebanistería a medida. Desde estanterías empotradas hasta molduras personalizadas, creamos piezas únicas que realzan su hogar.'
              },
              'commercial-renovation': {
                title: 'Renovación Comercial',
                description: 'Servicios profesionales de renovación comercial para oficinas, locales comerciales y empresas. Minimice el tiempo de inactividad mientras maximiza el impacto.'
              }
            }
          },
          cta: {
            title: '¿Listo para transformar su espacio?',
            subtitle: 'Hablemos de su proyecto de renovación y hagamos realidad su visión.',
            primaryButton: 'Obtenga una cotización gratis',
            secondaryButton: 'Ver portafolio'
          },
          testimonials: {
            title: 'Lo que dicen nuestros clientes',
            subtitle: 'Con la confianza de los propietarios de viviendas en todo Jacksonville',
            items: {
              'testimonial-1': {
                text: 'Legacy Renova Design transformó nuestra anticuada cocina en un impresionante espacio moderno. Su atención al detalle y su compromiso con la calidad superaron nuestras expectativas. ¡Muy recomendable!'
              },
              'testimonial-2': {
                text: 'Profesionales, confiables y talentosos. Renovaron nuestro baño principal y los resultados son increíbles. El equipo fue cortés y completó el proyecto a tiempo y dentro del presupuesto.'
              },
              'testimonial-3': {
                text: 'Contratamos a Legacy Renova Design para una renovación completa de la casa y no podríamos estar más contentos. Escucharon nuestra visión y la hicieron realidad con una artesanía excepcional. ¡Verdaderos profesionales!'
              },
              'testimonial-4': {
                text: 'Desde la consulta inicial hasta el recorrido final, todo se manejó con profesionalismo. Nuestra nueva cocina es hermosa y funcional. ¡Gracias Legacy Renova Design!'
              },
              'testimonial-5': {
                text: 'La calidad del trabajo es sobresaliente. Renovaron nuestro baño de invitados y parece sacado de una revista. Muy impresionado con su ética de trabajo y comunicación.'
              },
              'testimonial-6': {
                text: 'Servicio excepcional de principio a fin. El equipo fue profesional, limpio y entregó exactamente lo que prometieron. La renovación de nuestra oficina en casa resultó mejor de lo que imaginábamos.'
              }
            }
          },
          gallery: {
            title: 'Proyectos Destacados',
            subtitle: 'Transformando espacios con precisión y cuidado',
            closeLightbox: 'Cerrar lightbox'
          },
          projects: {
            items: {
              'modern-kitchen-jacksonville': {
                title: 'Renovación de Cocina Moderna',
                category: 'Remodelación de Cocina'
              },
              'luxury-bathroom-remodel': {
                title: 'Baño Principal de Lujo',
                category: 'Renovación de Baño'
              },
              'contemporary-living-room': {
                title: 'Espacio de Vida Contemporáneo',
                category: 'Renovación Completa del Hogar'
              },
              'elegant-kitchen-redesign': {
                title: 'Rediseño de Cocina Elegante',
                category: 'Remodelación de Cocina'
              },
              'modern-bathroom-update': {
                title: 'Actualización de Baño Moderno',
                category: 'Renovación de Baño'
              },
              'home-office-conversion': {
                title: 'Conversión de Oficina en Casa',
                category: 'Renovación Completa del Hogar'
              },
              'outdoor-living-space': {
                title: 'Espacio de Vida al Aire Libre',
                category: 'Renovación Completa del Hogar'
              },
              'master-bedroom-suite': {
                title: 'Suite de Dormitorio Principal',
                category: 'Renovación Completa del Hogar'
              },
              'guest-bathroom-refresh': {
                title: 'Renovación de Baño de Invitados',
                category: 'Renovación de Baño'
              }
            }
          }
        }
      }
    }
  });

export default i18n;

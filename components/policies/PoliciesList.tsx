import Container from "@/components/ui/Container";
import PolicyIcon, { type PolicyIconName } from "@/components/policies/PolicyIcon";

interface Policy {
  number: string;
  title: string;
  icon: PolicyIconName;
  content: React.ReactNode;
}

const policies: Policy[] = [
  {
    number: "01",
    title: "Citas y pruebas de vestido",
    icon: "calendar",
    content: <><p>Puedes agendar tu experiencia con hasta <strong>tres meses</strong> de anticipación.</p><p>Durante tu cita podrás probarte hasta <strong>cuatro vestidos</strong> sin costo.</p><p>Si deseas probar un quinto vestido o más, se cobrará un valor de <strong>$5.000</strong>, monto que será descontado del valor del vestido si decides realizar tu compra con nosotros.</p></>,
  },
  {
    number: "02",
    title: "Tu cita en el atelier",
    icon: "people",
    content: <><p>Para ofrecerte una experiencia cómoda y personalizada, puedes asistir con un máximo de <strong>tres acompañantes</strong>.</p><p>Te recomendamos llegar puntualmente. Contamos con una tolerancia máxima de <strong>15 minutos</strong>; pasado ese tiempo, y dependiendo de la agenda del día, la cita podrá necesitar ser reagendada para no afectar la experiencia de las siguientes novias.</p><p>Si necesitas reagendar, te pedimos hacerlo con al menos <strong>24 horas</strong> de anticipación.</p><p>Para cuidar nuestros vestidos durante las pruebas, recomendamos utilizar ropa interior adecuada y evitar maquillaje excesivo o labiales que puedan transferirse a las prendas.</p></>,
  },
  {
    number: "03",
    title: "Confección y entrega",
    icon: "thread",
    content: <><p>Cada vestido se confecciona especialmente para ti y nos comprometemos a entregarlo dentro de los plazos acordados.</p><p>Si por algún motivo extraordinario surgiera un inconveniente que impidiera entregar el vestido comprometido, te ofreceremos como alternativa un modelo disponible en stock de <strong>precio y características similares</strong> al vestido originalmente adquirido, buscando siempre una solución adecuada para tu matrimonio.</p></>,
  },
  {
    number: "04",
    title: "Ajustes incluidos",
    icon: "adjustments",
    content: <><p>El valor del vestido incluye hasta <strong>dos sesiones de ajuste</strong> con nuestra modista, planchado profesional antes de la entrega y bolsa para transportar el vestido.</p><p>Si fuera necesario realizar un tercer ajuste por motivos ajenos a Novias XL Atelier, este tendrá un costo adicional.</p></>,
  },
  {
    number: "05",
    title: "Personalizaciones",
    icon: "sparkles",
    content: <><p>Las modificaciones que cambien el diseño original del vestido se cotizan por separado.</p><p>Esto puede incluir incorporación de mangas, cambio de color distinto a blanco o marfil, alitas u otros detalles personalizados.</p><p>Cada solicitud será evaluada y cotizada de manera individual.</p></>,
  },
  {
    number: "06",
    title: "Reserva y pagos",
    icon: "payment",
    content: <><p>Para iniciar la confección del vestido se solicita un abono del <strong>50%</strong>.</p><p>Debido a que cada vestido es confeccionado especialmente para cada novia, los abonos realizados <strong>no son reembolsables</strong> en caso de desistir de la compra.</p><p>Si decides no continuar con el proceso, podrás cancelar el saldo pendiente para retirar el vestido confeccionado.</p></>,
  },
  {
    number: "07",
    title: "Tallas especiales",
    icon: "size",
    content: <><p>Nuestros diseños están disponibles hasta la <strong>talla 58</strong>.</p><p>Si necesitas una talla superior, realizaremos una confección especial, que podrá tener un costo adicional según las características del modelo.</p></>,
  },
  {
    number: "08",
    title: "Cambios físicos posteriores",
    icon: "measure",
    content: <><p>Las medidas se toman antes de iniciar la confección y durante los ajustes programados.</p><p>Si después de un ajuste la novia experimenta cambios importantes en sus medidas, los nuevos arreglos necesarios tendrán un costo adicional correspondiente al trabajo de la modista.</p></>,
  },
  {
    number: "09",
    title: "Objetos personales",
    icon: "belongings",
    content: <><p>Agradecemos cuidar tus pertenencias durante tu visita.</p><p>Novias XL Atelier no se responsabiliza por objetos olvidados o extraviados dentro del atelier.</p></>,
  },
  {
    number: "10",
    title: "Retiro del vestido",
    icon: "hanger",
    content: <><p>Una vez que tu vestido esté listo, nos comunicaremos contigo para coordinar su retiro.</p><p>Si el vestido permanece en el atelier por más de <strong>seis meses</strong> desde la fecha en que se informó que estaba disponible para retiro, Novias XL Atelier no podrá hacerse responsable de su resguardo.</p></>,
  },
];

export default function PoliciesList() {
  return (
    <section className="policies-content" aria-label="Políticas de atención y compra">
      <Container>
        <ol className="policies-list">
          {policies.map((policy) => (
            <li className="policy-item" key={policy.number}>
              <div className="policy-symbol">
                <span className="policy-icon"><PolicyIcon name={policy.icon} /></span>
                <span className="policy-number" aria-hidden="true">{policy.number}</span>
              </div>
              <article className="policy-copy">
                <h2>{policy.title}</h2>
                <div className="policy-prose">{policy.content}</div>
              </article>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

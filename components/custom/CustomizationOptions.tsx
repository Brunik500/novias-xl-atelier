import Container from "@/components/ui/Container";

export interface CustomizationOption {
  id: string;
  name: string;
}

interface CustomizationOptionsProps {
  options: CustomizationOption[];
}

export default function CustomizationOptions({ options }: CustomizationOptionsProps) {
  return (
    <section className="custom-options" aria-labelledby="options-title">
      <Container>
        <div className="custom-heading">
          <p className="custom-kicker">Libertad creativa</p>
          <h2 id="options-title">No estás limitada a un catálogo</h2>
          <p>Podemos combinar formas, materiales y detalles para crear una propuesta equilibrada, personal y fácil de imaginar.</p>
        </div>
        <div className="custom-option-grid">
          {options.map((option, index) => (
            <div className="custom-option-item" key={option.id}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <p>{option.name}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

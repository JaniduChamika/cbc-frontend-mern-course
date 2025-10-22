export default function ProdectCard(props) {
      return (
            <div>
                  <h1>{props.name}</h1>
                  <img src={props.imageUrl} alt={props.name} />
                  <span>Rs.{props.price}</span>
            </div>
      );
}
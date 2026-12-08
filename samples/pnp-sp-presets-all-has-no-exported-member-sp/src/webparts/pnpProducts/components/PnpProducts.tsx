import * as React from "react";
import { MessageBar, MessageBarType, Spinner } from "@fluentui/react";
import styles from "./PnpProducts.module.scss";
import { IPnpProductsProps } from "./IPnpProductsProps";
import { IProduct } from "../models/IProduct";

const PnpProducts: React.FC<IPnpProductsProps> = ({ service, listTitle }) => {
  const [webTitle, setWebTitle] = React.useState<string>("");
  const [products, setProducts] = React.useState<IProduct[] | undefined>(undefined);
  const [error, setError] = React.useState<string>("");

  React.useEffect(() => {
    Promise.all([service.getWebTitle(), service.getProducts()])
      .then(([title, items]) => {
        setWebTitle(title);
        setProducts(items);
      })
      .catch((err: Error) => setError(err.message));
  }, [service, listTitle]);

  if (error) {
    return <MessageBar messageBarType={MessageBarType.error}>{error}</MessageBar>;
  }
  if (!products) {
    return <Spinner label={`Loading ${listTitle}...`} />;
  }

  return (
    <section className={styles.pnpProducts}>
      <h2>{listTitle}</h2>
      <p>Site: {webTitle} - {products.length} items read with PnPjs v4 (spfi + SPFx)</p>
      <table className={styles.table}>
        <thead>
          <tr><th>ID</th><th>Product</th><th>Modified</th></tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.Id}>
              <td>{p.Id}</td>
              <td>{p.Title}</td>
              <td>{new Date(p.Modified).toLocaleDateString("en-US")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default PnpProducts;

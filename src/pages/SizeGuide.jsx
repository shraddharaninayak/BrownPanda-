import Layout from '../components/Layout';

export default function SizeGuide() {
  return (
    <Layout
      title="Size Guide | Brown Panda"
      description="Detailed garment measurements for Brown Panda Men's Shirts, Kids' Wear, and Kurta Sets."
    >
      <section className="bp-info-main">
        <div className="bp-info-wrap">
          <p className="eyebrow">FIT &amp; MEASUREMENTS</p>
          <h1>Size Guide</h1>
          <p className="bp-info-lead">
            Brown Panda silhouettes are cut for everyday breathability and effortless comfort. All
            body measurements below are in centimetres.
          </p>
          <div className="bp-info-section">
            <h2>Men’s Collection (Shirts &amp; Kurtas)</h2>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Size</th>
                    <th scope="col">Chest (cm)</th>
                    <th scope="col">Waist (cm)</th>
                    <th scope="col">Length (cm)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">S</th>
                    <td>94–99</td>
                    <td>78–83</td>
                    <td>71</td>
                  </tr>
                  <tr>
                    <th scope="row">M</th>
                    <td>100–105</td>
                    <td>84–89</td>
                    <td>73</td>
                  </tr>
                  <tr>
                    <th scope="row">L</th>
                    <td>106–111</td>
                    <td>90–95</td>
                    <td>75</td>
                  </tr>
                  <tr>
                    <th scope="row">XL</th>
                    <td>112–118</td>
                    <td>96–102</td>
                    <td>77</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="bp-info-section">
            <h2>Kids’ Collection (Boys’ Sets &amp; Kurta Sets)</h2>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Age</th>
                    <th scope="col">Chest (cm)</th>
                    <th scope="col">Waist (cm)</th>
                    <th scope="col">Height (cm)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">3–4 Yrs</th>
                    <td>56–59</td>
                    <td>52–54</td>
                    <td>98–104</td>
                  </tr>
                  <tr>
                    <th scope="row">5–6 Yrs</th>
                    <td>60–63</td>
                    <td>55–57</td>
                    <td>110–116</td>
                  </tr>
                  <tr>
                    <th scope="row">7–8 Yrs</th>
                    <td>64–68</td>
                    <td>58–61</td>
                    <td>122–128</td>
                  </tr>
                  <tr>
                    <th scope="row">9–10 Yrs</th>
                    <td>69–74</td>
                    <td>62–65</td>
                    <td>134–140</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

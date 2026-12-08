
import './FieldDetails.css';

const FIELD_DETAILS = {
  'Solar Energy': {
    intro: 'Solar energy converts sunlight into electricity or heat using technologies such as photovoltaic panels and solar thermal systems.',
    importance: 'It can provide clean electricity for homes, industries, agriculture, and remote communities.',
    challenges: [
      'Solar panels produce less electricity when sunlight is limited.',
      'Energy storage is needed to provide electricity at night.',
      'Installation costs can be difficult for low-income communities.',
      'Dust and high temperatures can affect system performance.'
    ],
    opportunities: [
      'Develop affordable solar systems for remote areas.',
      'Improve panel efficiency in hot and dusty environments.',
      'Create better ways to store solar electricity.',
      'Design solar-powered solutions for agriculture and water pumping.'
    ],
    question: 'How could solar energy become more affordable, reliable, and accessible?'
  },

  'Wind Energy': {
    intro: 'Wind energy uses the movement of air to rotate turbine blades and generate electricity.',
    importance: 'Wind power is an important renewable energy source that can generate electricity on land and offshore.',
    challenges: [
      'Wind speed is not constant throughout the day.',
      'Wind turbines require suitable locations.',
      'Turbine installation and maintenance can be expensive.',
      'Some projects may affect birds, wildlife, and nearby communities.'
    ],
    opportunities: [
      'Design turbines that work efficiently at lower wind speeds.',
      'Develop smaller turbines for local communities.',
      'Improve turbine maintenance and monitoring.',
      'Explore hybrid wind and solar systems.'
    ],
    question: 'How can we generate more reliable electricity from changing wind conditions?'
  },

  'Hydropower': {
    intro: 'Hydropower generates electricity by using moving or falling water to drive turbines or other energy-conversion systems.',
    importance: 'It can provide reliable electricity and support energy storage in suitable locations.',
    challenges: [
      'Large dams can affect river ecosystems.',
      'Some locations have limited water resources.',
      'Droughts can reduce electricity generation.',
      'Construction may require significant investment.'
    ],
    opportunities: [
      'Develop small-scale hydropower systems.',
      'Improve turbine efficiency.',
      'Explore systems that minimize environmental impacts.',
      'Use flowing water in canals and existing infrastructure.'
    ],
    question: 'How can we use the movement of water to generate electricity with less environmental impact?'
  },

  'Biomass Energy': {
    intro: 'Biomass energy uses organic materials such as agricultural residues, wood waste, and certain organic wastes to produce heat, electricity, or biofuels.',
    importance: 'It can help turn suitable organic residues into useful energy resources.',
    challenges: [
      'Collecting and transporting biomass can be expensive.',
      'Some conversion processes require significant energy.',
      'Poorly managed systems may cause air pollution.',
      'Biomass resources may be seasonal.'
    ],
    opportunities: [
      'Convert agricultural residues into useful energy.',
      'Improve biogas production systems.',
      'Develop low-cost biomass processing technologies.',
      'Create solutions for agricultural waste management.'
    ],
    question: 'How can organic waste become a useful energy resource instead of being discarded?'
  },

  'Geothermal Energy': {
    intro: 'Geothermal energy uses heat from beneath the Earth for heating and, in suitable locations, electricity generation.',
    importance: 'It can provide a relatively consistent source of energy that does not depend on daily weather conditions.',
    challenges: [
      'Suitable geothermal resources are not available everywhere.',
      'Exploration and drilling can be expensive.',
      'Some systems require specialized equipment.',
      'Geological conditions can make projects difficult.'
    ],
    opportunities: [
      'Develop more affordable geothermal heating systems.',
      'Improve heat-exchange technologies.',
      'Explore geothermal applications for agriculture.',
      'Develop solutions for locations with moderate underground temperatures.'
    ],
    question: 'How can underground heat be used more efficiently and affordably?'
  },

  'Hydrogen Energy': {
    intro: 'Hydrogen can be used as an energy carrier. When produced using renewable electricity through electrolysis, it can support lower-emission energy systems.',
    importance: 'Hydrogen may help sectors that are difficult to electrify directly, including some industrial processes and heavy transport.',
    challenges: [
      'Producing low-emission hydrogen can be expensive.',
      'Storage and transportation require special systems.',
      'Electrolysis requires electricity and water.',
      'Infrastructure for hydrogen is still developing.'
    ],
    opportunities: [
      'Improve electrolyzer efficiency.',
      'Develop safer and more affordable storage solutions.',
      'Explore renewable-powered hydrogen production.',
      'Find suitable applications for hydrogen in industry.'
    ],
    question: 'How can renewable hydrogen become more efficient and practical?'
  },

  'Ocean Energy': {
    intro: 'Ocean energy captures power from natural ocean movements and conditions, including waves, tides, and ocean temperature differences.',
    importance: 'It offers opportunities for coastal regions and may complement other renewable energy sources.',
    challenges: [
      'Marine equipment faces corrosion from saltwater.',
      'Ocean conditions can be difficult to predict.',
      'Installation and maintenance can be expensive.',
      'Devices must be designed to withstand strong waves and storms.'
    ],
    opportunities: [
      'Develop durable wave-energy devices.',
      'Improve tidal-energy conversion systems.',
      'Explore small-scale coastal energy solutions.',
      'Create better monitoring systems for marine equipment.'
    ],
    question: 'How can we capture energy from the ocean while protecting marine environments?'
  },

  'Energy Storage': {
    intro: 'Energy storage technologies save electricity or energy in another form so it can be used when it is needed.',
    importance: 'Storage helps balance electricity supply and demand and makes renewable energy systems more reliable.',
    challenges: [
      'Some storage technologies have high initial costs.',
      'Battery materials and recycling require careful management.',
      'Storage systems lose some energy during charging and discharging.',
      'Different applications require different storage durations.'
    ],
    opportunities: [
      'Develop more affordable storage technologies.',
      'Improve battery lifespan and recycling.',
      'Explore thermal and mechanical energy storage.',
      'Create storage systems for homes and remote communities.'
    ],
    question: 'How can renewable energy be stored more safely, affordably, and efficiently?'
  },

  'Smart Grids': {
    intro: 'Smart grids use digital communication, sensors, and control systems to monitor and manage electricity networks.',
    importance: 'They can help electricity networks respond to changing demand and integrate renewable energy sources.',
    challenges: [
      'Integrating different energy sources can be complex.',
      'Grid infrastructure may need modernization.',
      'Digital systems require strong cybersecurity.',
      'Managing electricity demand in real time can be challenging.'
    ],
    opportunities: [
      'Develop smarter electricity monitoring systems.',
      'Improve renewable energy integration.',
      'Create tools for demand management.',
      'Develop affordable grid-monitoring solutions.'
    ],
    question: 'How can digital technology make electricity networks smarter and more reliable?'
  },

  'Energy Efficiency': {
    intro: 'Energy efficiency means using less energy to provide the same service, such as lighting, cooling, heating, or transportation.',
    importance: 'Reducing energy waste can lower costs, reduce demand, and support environmental goals.',
    challenges: [
      'Older buildings may waste significant energy.',
      'Efficient equipment can have higher initial costs.',
      'Energy waste is not always easy to identify.',
      'Users may not know how much energy their devices consume.'
    ],
    opportunities: [
      'Develop smart systems that detect energy waste.',
      'Improve building insulation and cooling.',
      'Create efficient lighting and appliances.',
      'Design affordable energy-monitoring tools.'
    ],
    question: 'How can we provide the same services while using less electricity?'
  },

  'Waste-to-Energy': {
    intro: 'Waste-to-energy technologies recover useful energy from suitable waste materials through processes such as anaerobic digestion and controlled thermal conversion.',
    importance: 'When carefully designed, these systems can support waste management and recover energy from materials that cannot be reused or recycled.',
    challenges: [
      'Waste must be properly separated and managed.',
      'Some technologies require expensive facilities.',
      'Poorly controlled processes can cause pollution.',
      'Not all waste materials are suitable for energy recovery.'
    ],
    opportunities: [
      'Develop small-scale biogas systems.',
      'Improve organic waste collection and sorting.',
      'Recover energy from suitable agricultural residues.',
      'Create monitoring systems to reduce emissions.'
    ],
    question: 'How can we recover useful energy from waste while protecting people and the environment?'
  },

  'Hybrid Renewable Systems': {
    intro: 'Hybrid renewable systems combine two or more energy sources, such as solar and wind, and may include energy storage to improve reliability.',
    importance: 'Combining complementary sources can help provide a more stable energy supply in different conditions.',
    challenges: [
      'Different energy sources must be coordinated.',
      'System design and control can be complex.',
      'Initial costs may be high.',
      'The best combination depends on local conditions.'
    ],
    opportunities: [
      'Design solar-wind systems for remote communities.',
      'Develop intelligent energy-management controllers.',
      'Combine renewable sources with suitable storage.',
      'Create modular systems that can expand over time.'
    ],
    question: 'How can different renewable energy sources work together to provide reliable electricity?'
  }
};

function FieldDetails({ field, image, icon, onBack, onSubmit }) {
  const details = FIELD_DETAILS[field];

  if (!details) {
    return (
      <div className="field-details-page">
        <div className="field-details-container">
          <h1>Field not found</h1>
          <button onClick={onBack}>Back to Innovations</button>
        </div>
      </div>
    );
  }

  return (
    <div className="field-details-page">
      <div className="field-details-container">

        <button className="field-back-button" onClick={onBack}>
          ← Back to All Fields
        </button>

        <div className="field-hero">
          <img src={image} alt={field} />

          <div className="field-hero-overlay">
            <span className="field-icon">{icon}</span>
            <p>EXPLORE THE FIELD</p>
            <h1>{field}</h1>
            <span>Discover challenges. Explore possibilities. Create impact.</span>
          </div>
        </div>

        <section className="field-info-section">
          <span className="field-section-label">01 / UNDERSTANDING THE FIELD</span>
          <h2>About {field}</h2>
          <p>{details.intro}</p>
          <p>{details.importance}</p>
        </section>

        <section className="field-info-section">
          <span className="field-section-label">02 / THE CHALLENGES</span>
          <h2>Problems That Need Solutions</h2>
          <p className="field-section-intro">
            Every field has challenges. Understanding them is the first
            step toward creating meaningful innovations.
          </p>

          <div className="field-challenges-grid">
            {details.challenges.map((challenge, index) => (
              <article className="field-challenge-card" key={index}>
                <span>0{index + 1}</span>
                <p>{challenge}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="field-info-section">
          <span className="field-section-label">03 / INNOVATION POSSIBILITIES</span>
          <h2>Where Can You Innovate?</h2>
          <p className="field-section-intro">
            These are possible directions for research and innovation.
            You are also welcome to explore a completely different idea.
          </p>

          <div className="field-opportunities-list">
            {details.opportunities.map((opportunity, index) => (
              <div className="field-opportunity-item" key={index}>
                <span>✧</span>
                <p>{opportunity}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="field-question-section">
          <span className="field-section-label">04 / THINK DIFFERENTLY</span>
          <h2>A Question to Inspire You</h2>
          <p>{details.question}</p>
        </section>

        <section className="field-submit-section">
          <span className="field-section-label">YOUR IDEA STARTS HERE</span>
          <h2>Have an idea in {field}?</h2>
          <p>
            Your perspective could become the beginning of a new solution.
            Share your innovation with the LUMINIA community.
          </p>

          <button onClick={() => onSubmit(field)}>
            Submit Your Idea →
          </button>
        </section>

      </div>
    </div>
  );
}

export default FieldDetails;

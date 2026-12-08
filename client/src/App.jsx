
import React from "react";


import {
  Routes,
  Route,
  Link,
  useParams,
  Navigate,
  useLocation,
} from "react-router-dom";

import { motion } from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Droplets,
  Heart,
  Leaf,
  PawPrint,
  ShieldCheck,
  HandHeart,
  CheckCircle2,
  Sprout,
} from "lucide-react";

import {
  useState,
} from "react";

import {
  Header,
  Footer,
  PageIntro,
  SectionTitle,
  MissionIcon,
} from "./components";

import {
  missions,
  organisation,
  otherInitiatives,
  foundationValues,
  principles,
} from "./content";

import api from "./api";
import Education from './pages/Education';
import Cleanliness from './pages/Cleanliness';
import GaushalaSeva from './pages/GaushalaSeva';
import AnnaSeva from './pages/AnnaSeva';
import HelpingHand from './pages/HelpingHand'
import AdminLogin from './admin/AdminLogin'
import AdminPanel from './admin/AdminPanel'


// ============================================================
// SHARED ANIMATION SETTINGS
// ============================================================

const fade = {
  hidden: {
    opacity: 0,
    y: 18,
  },

  visible: {
    opacity: 1,
    y: 0,
  },
};


// ============================================================
// MISSION CARD COMPONENT
// ============================================================


function MissionCard({ mission }) {

  const missionRoutes = {
    education: "/missions/education",
    "river-cleanliness": "/missions/cleanliness",
    gaushala: "/missions/gaushala-seva",
    "anna-seva": "/missions/anna-seva",
    "helping-hand": "/missions/helping-hand",
  };

  const destination =
    missionRoutes[mission.slug] || `/missions/${mission.slug}`;

  return (
    <motion.article
      className="mission-card"
      initial={{
        opacity: 0,
        y: 25,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.5,
      }}
    >

      <div className="mission-card-image">

        <img
          src={mission.image}
          alt={mission.title}
        />

        <span className="mission-number">
          {mission.number}
        </span>

      </div>


      <div className="mission-card-body">

        <div className="icon-bubble">
          <MissionIcon slug={mission.slug} />
        </div>

        <h3>
          {mission.title}
        </h3>

        <p>
          {mission.intro}
        </p>


        {/* OPEN THE CORRECT MISSION PAGE */}

        <Link
          to={destination}
          className="text-link"
        >
          Explore Mission

          <ArrowUpRight size={17} />
        </Link>

      </div>

    </motion.article>
  );
}


// ============================================================
// HOME PAGE
// ============================================================


function Home() {
  const missionStories = [
    {
      number: "01",
      eyebrow: "Education and opportunity",
      title: "A child's background should never decide how far they can go.",
      description:
        "Education gives people more than information. It helps them develop confidence, make informed decisions, discover their abilities and participate more fully in society. Yet many families face difficulties that make regular learning harder to access.",
      paragraphs: [
        "A child may have the desire to study but lack books, stationery, a suitable place to learn or someone who can provide additional guidance. Some students need encouragement to continue their education, while others need access to digital resources and practical learning opportunities.",
        "The Foundation hopes to develop education-focused initiatives that recognise these different needs. Our intention is to support learning opportunities for children from economically weaker backgrounds, encourage girls' education and help young people develop the confidence and skills needed for the future.",
        "We also recognise that learning does not end with school. Adult education, digital awareness, vocational skills and opportunities for continued learning can help individuals become more independent and better prepared for changing circumstances.",
      ],
      priorities: [
        "Learning support and educational resources",
        "Books, stationery and study materials",
        "Encouragement for girls' education",
        "Scholarships and educational assistance, subject to resources",
        "Digital literacy and computer awareness",
        "Libraries and opportunities for continued learning",
        "Vocational and practical skill development",
      ],
      closing:
        "Our hope is to help create an environment in which children are encouraged to ask questions, explore their interests and continue learning without feeling that their circumstances have already decided their future.",
      image:
        "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1400&q=85",
      link: "/missions/education",
      button: "Explore Education Mission",
    },
    {
      number: "02",
      eyebrow: "Environmental responsibility",
      title: "The rivers we protect today are part of the world we leave tomorrow.",
      description:
        "Rivers are much more than flowing water. They support communities, agriculture, wildlife, livelihoods and ecosystems. Their condition is closely connected with the choices people make every day.",
      paragraphs: [
        "Plastic waste, careless disposal of household garbage, untreated waste and a lack of public awareness can place pressure on river environments. Pollution is not only a problem at the riverbank; it is also connected to how communities manage waste and understand their surroundings.",
        "The Foundation aims to develop awareness and conservation activities relating to the cleanliness of the Ganga and Yamuna. We hope to encourage responsible waste practices, community participation, plantation and learning about the importance of healthy water systems.",
        "Any future clean-up or restoration activity would need to be planned with appropriate permissions, local coordination and safe waste-handling arrangements. We believe that environmental work should be organised responsibly rather than treated as a one-day activity.",
      ],
      priorities: [
        "Public awareness about river pollution",
        "Responsible disposal and segregation of waste",
        "Reducing the use and careless disposal of plastic",
        "Community participation in cleanliness activities",
        "Tree plantation and care for green spaces",
        "Water conservation awareness",
        "Collaboration with local environmental groups",
      ],
      closing:
        "A cleaner river environment requires more than occasional attention. It grows from everyday responsibility, informed communities and a willingness to protect shared natural resources.",
      image:
        "https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?auto=format&fit=crop&w=1400&q=85",
      link: "/missions/cleanliness",
      button: "Explore Environmental Mission",
    },
    {
      number: "03",
      eyebrow: "Animal welfare and compassion",
      title: "Care should not stop when an animal cannot speak for itself.",
      description:
        "Animals depend on people for food, water, protection and medical attention in many circumstances. Their welfare requires patience and consistent responsibility, not just good intentions.",
      paragraphs: [
        "A healthy and safe shelter requires everyday attention. Clean drinking water, suitable fodder, adequate shelter, hygienic surroundings and access to veterinary care are all important parts of responsible animal management.",
        "The Foundation has stated that it owns an existing Gaushala. We believe that the welfare of animals should remain central to the way such a facility is maintained. Information about the location, animal count, facilities and veterinary arrangements will be shared after the details have been verified.",
        "Our intended approach to animal welfare includes responsible care, awareness against cruelty, attention to injured or vulnerable animals where capacity permits and cooperation with qualified veterinary professionals.",
      ],
      priorities: [
        "Suitable fodder and regular access to clean water",
        "Veterinary consultation and medical attention",
        "Clean and appropriately maintained shelter",
        "Preventive healthcare under veterinary guidance",
        "Responsible handling and animal safety",
        "Awareness about kindness and protection of animals",
        "Careful records and transparent information",
      ],
      closing:
        "For us, compassion should be visible in everyday care. The needs of every animal deserve thoughtful attention, and the responsibilities of a Gaushala should be taken seriously throughout the year.",
      image:
        "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=1400&q=85",
      link: "/missions/gaushala-seva",
      button: "Explore Gaushala and Animal Care",
    },
    {
      "number": "04",
      "eyebrow": "Anna Seva · Food and nourishment",
      "title": "No one should have to face the day on an empty stomach.",
      "description": "A nourishing meal can offer strength, comfort and hope. For children, older people and families experiencing hardship, access to food can be an everyday challenge that deserves thoughtful attention.",
      "paragraphs": [
        "Anna Seva reflects our belief that food assistance should be offered with kindness and respect. A child should be able to concentrate on learning, an elderly person should feel cared for, and a family facing financial difficulties should not feel ashamed to seek support.",
        "The Foundation hopes to develop food-service activities based on actual community needs. Wherever resources and suitable arrangements permit, this may include nutritious meals, essential food supplies and community participation in responsible distribution.",
        "Food service requires careful planning. We aim to give importance to freshness, safe preparation and storage, cleanliness, orderly distribution, reducing unnecessary food waste and maintaining transparent records of support."
      ],
      "priorities": [
        "Nutritious and wholesome meals",
        "Food assistance for vulnerable families",
        "Support for children and senior citizens",
        "Community food-service initiatives",
        "Hygienic preparation and safe distribution",
        "Reducing unnecessary food waste",
        "Respectful service and transparent use of resources"
      ],
      "closing": "Anna Seva is about more than offering food. It is about recognising that every person deserves nourishment, dignity and a sense of belonging.",
      "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85",
      "link": "/missions/anna-seva",
      "button": "Explore Anna Seva"
    },
    {
      "number": "05",
      "eyebrow": "Helping Hand · Humanity and community support",
      "title": "A little kindness can remind someone that they are not alone.",
      "description": "Every community has people facing difficulties that are not always visible. A child without learning materials, a family struggling to meet essential needs or an older person living in isolation may benefit from thoughtful support.",
      "paragraphs": [
        "Helping Hand expresses our belief that serving humanity begins with listening, understanding and responding to genuine needs without judgement. Assistance should strengthen a person’s dignity rather than make them feel dependent or overlooked.",
        "The Foundation hopes to explore responsible community initiatives for vulnerable families, children, women and senior citizens. Depending on available resources and appropriate arrangements, support may include essential supplies, educational materials, awareness and connections with suitable welfare resources.",
        "We want volunteers, community groups and responsible organisations to work together in ways that respect privacy, safety and individual circumstances. Activities should be planned carefully, particularly when they involve children or other vulnerable people."
      ],
      "priorities": [
        "Food, clothing and essential supplies",
        "Educational support for children",
        "Women empowerment and skill development",
        "Assistance for vulnerable families",
        "Care and companionship for senior citizens",
        "Child welfare and safeguarding",
        "Community volunteering and responsible partnerships"
      ],
      "closing": "Helping Hand represents a continuing commitment to compassion and shared responsibility. Every genuine effort, however small, can help create a more caring and supportive community.",
      "image": "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1000&q=85",
      "link": "/missions/helping-hand",
      "button": "Explore Helping Hand"
    },
  ];

  const programmeSteps = [
    {
      number: "01",
      title: "Understand the real need",
      text:
        "Before planning an activity, we aim to understand the people, animals or environment concerned. Listening to local communities and learning about existing challenges helps ensure that a proposed programme responds to a genuine need.",
    },
    {
      number: "02",
      title: "Plan with care",
      text:
        "A meaningful initiative requires a clear purpose, realistic objectives, suitable resources and responsible people. We want our plans to consider practical requirements instead of relying only on attractive promises.",
    },
    {
      number: "03",
      title: "Work with the right people",
      text:
        "Teachers, veterinarians, environmental organisations, community groups and other knowledgeable partners can bring valuable experience. We hope to build relationships that strengthen the quality and responsibility of future activities.",
    },
    {
      number: "04",
      title: "Use resources responsibly",
      text:
        "Resources entrusted to a charitable organisation carry a responsibility. We intend to maintain appropriate records, support genuine programme needs and follow the Foundation's financial and administrative responsibilities.",
    },
    {
      number: "05",
      title: "Review and communicate",
      text:
        "We want to learn from activities, review what worked and identify what needs improvement. Verified updates, appropriate documentation and honest communication should remain part of the process.",
    },
  ];

  const additionalCauses = [
    {
      title: "Healthcare and medical assistance",
      description:
        "Supporting charitable objectives connected with health awareness, medical assistance and access to care for people who may need support. Any programme would depend on available resources and appropriate professional involvement.",
    },
    {
      title: "Women empowerment",
      description:
        "Encouraging opportunities for women through education, awareness, practical skills and initiatives that support confidence, independence and participation in community life.",
    },
    {
      title: "Child welfare",
      description:
        "Recognising the importance of children's safety, education, development and dignity. We hope to support activities that contribute to a more caring and supportive environment for children.",
    },
    {
      title: "Food, clothing and basic needs",
      description:
        "Exploring responsible forms of assistance for people facing difficult circumstances, including support connected with essential needs, subject to genuine requirements and available resources.",
    },
    {
      title: "Senior citizen welfare",
      description:
        "Promoting dignity, respect and social care for older people. Our wider charitable vision recognises the importance of companionship, community participation and appropriate assistance.",
    },
    {
      title: "Youth and vocational development",
      description:
        "Encouraging young people to build practical abilities, develop confidence and explore opportunities for learning, employment preparation and personal growth.",
    },
    {
      title: "Disaster relief and public assistance",
      description:
        "Recognising the importance of organised support during difficult circumstances. Any relief activity should be based on genuine needs, coordination and responsible distribution of assistance.",
    },
    {
      title: "Arts, culture and heritage",
      description:
        "Supporting the value of cultural expression, traditional knowledge, creativity and activities that help communities appreciate and preserve their shared heritage.",
    },
    {
      title: "Community development",
      description:
        "Encouraging local participation, awareness, cooperation and practical initiatives that can contribute to stronger and more informed communities.",
    },
  ];

  const participationOptions = [
    {
      icon: <BookOpen />,
      title: "Teachers and educators",
      text:
        "People with teaching experience can share ideas about learning support, educational resources, student guidance and ways to make learning more accessible.",
      action: "Share your interest",
    },
    {
      icon: <Leaf />,
      title: "Environmental volunteers",
      text:
        "People interested in conservation can help explore awareness activities, responsible waste practices and community participation in environmental protection.",
      action: "Join the community",
    },
    {
      icon: <PawPrint />,
      title: "Animal care professionals",
      text:
        "Veterinarians and people with relevant animal-care experience can contribute knowledge about responsible welfare practices and appropriate care arrangements.",
      action: "Connect with us",
    },
    {
      icon: <Heart />,
      title: "Supporters and donors",
      text:
        "People who believe in the Foundation's objectives can enquire about supporting its charitable purposes and receive verified contribution information.",
      action: "Explore support",
    },
  ];

  const questions = [
    {
      question: "Has the Foundation completed any projects?",
      answer:
        "The Foundation is still developing its education and river-cleanliness programmes. We are not presenting uncompleted plans as achievements. Verified updates will be shared as activities take place.",
    },
    {
      question: "What are the Foundation's main areas of work?",
      answer:
        "Our five central missions are Education for All, Clean Ganga and Yamuna, Gaushala Seva, Anna Seva and Helping Hand. The Trust Deed also describes other charitable objectives.",
    },
    {
      question: "Does the Foundation have a Gaushala?",
      answer:
        "The Foundation has stated that it owns an existing Gaushala. Its location, animal count, facilities and other operational details will be published after verification.",
    },
    {
      question: "Can I volunteer with the Foundation?",
      answer:
        "You can submit your interest through the Get Involved page. The Foundation can then consider suitable ways to connect your skills and interests with its developing programmes.",
    },
    {
      question: "Can I make an online donation through this website?",
      answer:
        "The current donation form records a donation enquiry only. It does not collect online payments. Please wait for verified contribution instructions from the Foundation and do not transfer money to personal accounts.",
    },
    {
      question: "Will donations receive an 80G tax benefit?",
      answer:
        "Any tax benefit depends on the Foundation's valid approval and the applicable legal conditions. Donors should verify the approval certificate and the relevant requirements before claiming a deduction.",
    },
  ];

  return (
    <>
      {/* ==================================================
          1. HERO
      ================================================== */}

      <section className="hero home-hero">
        <div className="hero-image" />
        <div className="home-hero-overlay" />

        <div className="container hero-content">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fade}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow eyebrow-light home-hero-label">
              Nayi Soch Ki Nayi Udaan Foundation
            </span>

            <h1>
              A New Thought.
              <br />
              <em>A Better Tomorrow.</em>
            </h1>

            <p className="home-hero-description">
              A child's opportunity, a cleaner natural environment
              and a life treated with compassion may seem like
              different causes. To us, they are connected by one
              belief: a better society begins when we take
              responsibility for one another.
            </p>

            <div className="hero-actions">
              <Link className="btn" to="/missions">
                Discover Our Missions
                <ArrowRight size={17} />
              </Link>

              <Link className="btn btn-outline-light" to="/about">
                About Our Foundation
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="home-hero-caption">
              <span className="home-caption-line" />
              A new beginning, guided by purpose.
            </div>
          </motion.div>
        </div>

        <div className="hero-note">
          <span className="dot" />
          Thoughtful action. Honest beginnings. Shared responsibility.
        </div>
      </section>


      {/* ==================================================
          2. OUR FOUR CORE BELIEFS
      ================================================== */}

      <section className="home-belief-strip">
        <div className="container home-belief-grid">
          <div>
            <BookOpen />
            <span>Learning for everyone</span>
          </div>

          <div>
            <Droplets />
            <span>Respect for nature</span>
          </div>

          <div>
            <PawPrint />
            <span>Kindness towards animals</span>
          </div>

          <div>
            <ShieldCheck />
            <span>Responsible service</span>
          </div>
        </div>
      </section>


      {/* ==================================================
          3. WHY THE FOUNDATION EXISTS
      ================================================== */}

      <section className="section home-introduction">
        <div className="container home-intro-grid">

          <motion.div
            className="home-intro-visual"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1200&q=85"
              alt="Children learning together"
            />

            <div className="home-image-note">
              <span className="home-image-note-icon">
                <Sprout size={23} />
              </span>

              <div>
                <b>A purpose that brings us together</b>
                <span>
                  Thoughtful beginnings can open the door to meaningful change.
                </span>
              </div>
            </div>
          </motion.div>


          <motion.div
            className="home-intro-copy"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="eyebrow">
              More than a name. A shared responsibility.
            </span>

            <h2 className="editorial-heading">
              We believe a better tomorrow is something we build together.
            </h2>

            <p className="lead-copy">
              Nayi Soch Ki Nayi Udaan Foundation was established
              with the intention of contributing to a society in
              which people are treated with dignity, natural
              resources are respected and animals receive
              compassionate care.
            </p>

            <p>
              The word "Nayi Soch" represents the importance of
              looking at familiar problems with fresh understanding.
              "Nayi Udaan" reflects the hope that every person and
              every community should have the opportunity to move
              towards a better future.
            </p>

            <p>
              We understand that social challenges are connected.
              A child's education is influenced by family
              circumstances and access to resources. Environmental
              health is influenced by community habits and public
              awareness. Animal welfare depends on consistent care,
              responsible management and compassion.
            </p>

            <p>
              This is why our charitable vision brings together
              different areas of service. We want our work to be
              guided by practical understanding rather than
              promises that are difficult to fulfil.
            </p>

            <p>
              Our journey is at an early stage. We are building
              the groundwork, developing programme plans and
              working towards creating a responsible foundation
              for future activities.
            </p>

            <Link className="text-link" to="/about">
              Learn more about our identity
              <ArrowUpRight size={17} />
            </Link>
          </motion.div>

        </div>
      </section>


      {/* ==================================================
          4. THE KIND OF FUTURE WE WANT TO HELP CREATE
      ================================================== */}

      <section className="section section-soft home-vision-section">
        <div className="container">

          <div className="home-centered-heading">
            <span className="eyebrow">The idea behind our work</span>

            <h2 className="editorial-heading">
              Imagine a society where care becomes a part of everyday life.
            </h2>

            <p>
              We believe progress should be visible not only in
              buildings or numbers, but also in the opportunities
              people receive, the environment they live in and
              the way living beings are treated.
            </p>
          </div>


          <div className="home-vision-grid">

            <article className="home-vision-card">
              <span className="home-vision-icon">
                <BookOpen size={26} />
              </span>

              <span className="eyebrow">For people</span>

              <h3>
                A future where opportunity is not limited by circumstance.
              </h3>

              <p>
                We hope to encourage access to learning, educational
                assistance and practical skills so that individuals
                can discover their abilities and take greater
                control of their futures.
              </p>
            </article>


            <article className="home-vision-card">
              <span className="home-vision-icon">
                <Leaf size={26} />
              </span>

              <span className="eyebrow">For the environment</span>

              <h3>
                A future where protecting nature is everyone's responsibility.
              </h3>

              <p>
                We hope to encourage communities to understand
                their relationship with rivers, water, trees and
                natural surroundings, and to take part in
                responsible environmental practices.
              </p>
            </article>


            <article className="home-vision-card">
              <span className="home-vision-icon">
                <PawPrint size={26} />
              </span>

              <span className="eyebrow">For animals</span>

              <h3>
                A future where compassion is reflected in everyday care.
              </h3>

              <p>
                We hope to promote humane treatment, responsible
                shelter management and awareness of the needs
                of animals that depend on people for protection
                and care.
              </p>
            </article>

          </div>
        </div>
      </section>


      {/* ==================================================
          5. OUR FIVE CENTRAL MISSIONS
      ================================================== */}

      <section className="section home-missions-overview">
        <div className="container">

          <div className="home-section-heading">
            <div>
              <span className="eyebrow">Our central commitments</span>

              <h2 className="editorial-heading">
                Five missions. One purpose.
              </h2>
            </div>

            <p>
              Our five missions focus on education, the cleanliness
              of the Ganga and Yamuna, Gaushala and animal welfare,
              food and nourishment through Anna Seva, and community
              welfare through Helping Hand. Each represents an
              important part of the Foundation's charitable vision.
            </p>
          </div>

          <div className="mission-grid">
            {missions.map((mission) => (
              <MissionCard
                key={mission.slug}
                mission={mission}
              />
            ))}
          </div>

        </div>
      </section>


      {/* ==================================================
          6. UNIQUE, DETAILED CONTENT FOR EACH MISSION
      ================================================== */}

      <section className="section home-mission-stories">
        <div className="container">

          <div className="home-centered-heading">
            <span className="eyebrow">A closer look at our priorities</span>

            <h2 className="editorial-heading">
              Every cause deserves understanding, planning and care.
            </h2>

            <p>
              These sections explain what each mission means to
              us, the challenges we recognise and the kinds of
              programmes we hope to develop. They describe our
              direction, not a claim that these activities have
              already been completed.
            </p>
          </div>


          <div className="home-feature-list">

            {missionStories.map((story, index) => (

              <motion.article
                className={`home-mission-feature ${
                  index % 2 === 1 ? "reverse" : ""
                }`}
                key={story.number}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.12,
                }}
                transition={{
                  duration: 0.65,
                }}
              >

                <div className="home-mission-image">
                  <img
                    src={story.image}
                    alt={story.eyebrow}
                  />

                  <span className="home-mission-image-label">
                    MISSION {story.number}
                  </span>
                </div>


                <div className="home-mission-copy">

                  <span className="eyebrow">
                    {story.eyebrow}
                  </span>

                  <h3>
                    {story.title}
                  </h3>

                  <p className="home-mission-intro">
                    {story.description}
                  </p>


                  {story.paragraphs.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>
                      {paragraph}
                    </p>
                  ))}


                  <div className="home-focus-panel">

                    <b>
                      What we hope to focus on
                    </b>

                    <div className="home-focus-list">
                      {story.priorities.map((priority) => (

                        <div
                          className="home-focus-item"
                          key={priority}
                        >
                          <CheckCircle2 size={17} />

                          <span>
                            {priority}
                          </span>
                        </div>

                      ))}
                    </div>

                  </div>


                  <p className="home-mission-closing">
                    {story.closing}
                  </p>


                  <Link
                    to={story.link}
                    className="text-link"
                  >
                    {story.button}
                    <ArrowUpRight size={17} />
                  </Link>

                </div>

              </motion.article>

            ))}

          </div>

        </div>
      </section>


      {/* ==================================================
          7. OTHER CHARITABLE OBJECTIVES
      ================================================== */}

      <section className="section section-soft home-other-initiatives">
        <div className="container">

          <div className="home-centered-heading">
            <span className="eyebrow">
              A wider charitable vision
            </span>

            <h2 className="editorial-heading">
              Our commitment to society extends beyond five missions.
            </h2>

            <p>
              The Foundation's charitable vision includes several
              other areas of public benefit. These objectives
              recognise that communities have different needs
              at different stages of life.

              We hope to explore suitable initiatives as resources,
              permissions and partnerships allow.
            </p>
          </div>


          <div className="home-initiative-grid">

            {additionalCauses.map((cause, index) => (

              <motion.article
                className="home-initiative-card"
                key={cause.title}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.04,
                }}
              >

                <span className="home-initiative-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="home-initiative-icon">
                  <HandHeart size={22} />
                </span>

                <h3>
                  {cause.title}
                </h3>

                <p>
                  {cause.description}
                </p>

                <span className="home-initiative-status">
                  Charitable objective / proposed area
                </span>

              </motion.article>

            ))}

          </div>


          <div className="home-other-link">
            <Link
              to="/other-initiatives"
              className="btn btn-outline"
            >
              Explore All Initiatives
              <ArrowRight size={17} />
            </Link>
          </div>

        </div>
      </section>


      {/* ==================================================
          8. HOW WE PLAN TO TURN IDEAS INTO ACTION
      ================================================== */}

      <section className="section home-approach">
        <div className="container">

          <div className="home-centered-heading">
            <span className="eyebrow">
              From intention to implementation
            </span>

            <h2 className="editorial-heading">
              We want every step to have a purpose.
            </h2>

            <p>
              Good intentions are only a beginning. Responsible
              charitable work also requires preparation,
              suitable people, thoughtful use of resources and
              a willingness to learn.
            </p>
          </div>


          <div className="home-process-grid">

            {programmeSteps.map((step) => (

              <article
                className="home-process-card"
                key={step.number}
              >

                <span className="home-process-number">
                  STEP {step.number}
                </span>

                <div className="home-process-line" />

                <h3>
                  {step.title}
                </h3>

                <p>
                  {step.text}
                </p>

              </article>

            ))}

          </div>

        </div>
      </section>


      {/* ==================================================
          9. HOW WE THINK ABOUT DONATIONS
      ================================================== */}

      <section className="section section-soft home-donation-explainer">
        <div className="container home-donation-grid">

          <div>
            <span className="eyebrow">
              Supporting charitable work
            </span>

            <h2 className="editorial-heading">
              Every contribution deserves responsibility.
            </h2>

            <p className="lead-copy">
              A donation is more than a financial contribution.
              It represents the trust someone places in an
              organisation and its purpose.
            </p>

            <p>
              We believe people should be able to understand
              the purpose for which they are considering
              contributing. The Foundation aims to communicate
              its charitable objectives clearly and share
              verified information about the use of resources.
            </p>

            <p>
              Contributions may be considered in relation to
              general charitable support, educational objectives,
              environmental initiatives or verified Gaushala
              requirements, subject to the Foundation's
              applicable processes and requirements.
            </p>

            <Link
              className="text-link"
              to="/donate"
            >
              Read about donation enquiries
              <ArrowUpRight size={17} />
            </Link>
          </div>


          <div className="home-donation-points">

            <div>
              <span>01</span>

              <div>
                <b>Understand the purpose</b>
                <p>
                  Know which charitable objective you wish
                  to support.
                </p>
              </div>
            </div>


            <div>
              <span>02</span>

              <div>
                <b>Receive verified instructions</b>
                <p>
                  Use only contribution details officially
                  confirmed by the Foundation.
                </p>
              </div>
            </div>


            <div>
              <span>03</span>

              <div>
                <b>Maintain appropriate records</b>
                <p>
                  Contributions and their use should be
                  handled through proper organisational
                  processes and records.
                </p>
              </div>
            </div>


            <div>
              <span>04</span>

              <div>
                <b>Share information honestly</b>
                <p>
                  Programme information and verified updates
                  should be communicated responsibly.
                </p>
              </div>
            </div>


            <div className="notice">
              <b>Important donation information</b>

              <p>
                The current website form records a donation
                enquiry only. It does not collect online
                payments. Do not transfer money to personal
                accounts or rely on unverified payment
                instructions.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* ==================================================
          10. HOW PEOPLE CAN PARTICIPATE
      ================================================== */}

      <section className="section home-get-involved">
        <div className="container">

          <div className="home-centered-heading">
            <span className="eyebrow">
              Every person can contribute differently
            </span>

            <h2 className="editorial-heading">
              A stronger community begins when people take part.
            </h2>

            <p>
              Not everyone supports a cause in the same way.
              Some people share professional knowledge, some
              offer their time, and others help through
              responsible financial support or partnerships.
            </p>
          </div>


          <div className="home-help-grid">

            {participationOptions.map((option) => (

              <article
                className="home-help-card"
                key={option.title}
              >

                <span className="home-help-icon">
                  {option.icon}
                </span>

                <h3>
                  {option.title}
                </h3>

                <p>
                  {option.text}
                </p>

                <Link
                  to={
                    option.title === "Supporters and donors"
                      ? "/donate"
                      : "/get-involved"
                  }
                  className="text-link"
                >
                  {option.action}
                  <ArrowUpRight size={16} />
                </Link>

              </article>

            ))}

          </div>

        </div>
      </section>


      {/* ==================================================
          11. OUR CURRENT STAGE
      ================================================== */}

      <section className="section home-current-stage">
        <div className="container home-stage-grid">

          <div>
            <span className="eyebrow">
              Our journey so far
            </span>

            <h2 className="editorial-heading">
              A beginning built on purpose, not exaggerated claims.
            </h2>

            <p className="lead-copy">
              The Foundation was established in 2025 with
              charitable objectives covering education,
              environmental protection, animal welfare and
              other areas of public benefit.
            </p>

            <p>
              At present, our education and river-cleanliness
              initiatives are in the programme-development
              stage. We are working towards establishing a
              responsible basis for future activities.
            </p>

            <p>
              The Foundation has stated that it owns an
              existing Gaushala. Details about the location,
              animal count, facilities and care arrangements
              will be shared after verification.
            </p>

            <p>
              We understand that trust cannot be built through
              promises alone. It must grow through accurate
              communication, responsible decisions and
              information that people can rely on.
            </p>

            <Link
              to="/journey"
              className="text-link"
            >
              Read our Foundation journey
              <ArrowUpRight size={17} />
            </Link>
          </div>


          <div className="home-stage-card">

            <div className="home-stage-card-top">
              <Sprout size={34} />

              <span>
                OUR CURRENT JOURNEY
              </span>
            </div>


            <div className="home-stage-step">
              <span className="home-stage-dot active" />

              <div>
                <b>2025 — Foundation established</b>

                <p>
                  The Foundation's charitable objectives
                  were set out in the Trust Deed.
                </p>
              </div>
            </div>


            <div className="home-stage-step">
              <span className="home-stage-dot" />

              <div>
                <b>Present — Programme development</b>

                <p>
                  Preparing plans, reviewing needs and
                  developing the groundwork for future work.
                </p>
              </div>
            </div>


            <div className="home-stage-step">
              <span className="home-stage-dot" />

              <div>
                <b>Looking ahead — Responsible implementation</b>

                <p>
                  Sharing verified programme activities,
                  partnerships and updates as work progresses.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* ==================================================
          12. OUR TRANSPARENCY PROMISE
      ================================================== */}

      <section className="section home-honesty-section">
        <div className="container">

          <div className="home-honesty">

            <div className="home-honesty-symbol">
              <ShieldCheck
                size={48}
                strokeWidth={1.3}
              />
            </div>


            <div className="home-honesty-content">

              <span className="eyebrow eyebrow-light">
                Our promise to the community
              </span>

              <h2>
                We would rather share an honest beginning
                than a story that is not ours to tell.
              </h2>

              <p>
                We know that people deserve clear information
                when they decide to trust a charitable
                organisation. That is why we want our website
                to distinguish between objectives, planned
                activities and work that has actually taken place.
              </p>

              <p>
                We will not invent project photographs,
                beneficiary figures, donation totals or
                programme achievements. We intend to share
                information when it has been confirmed and
                can be responsibly communicated.
              </p>

              <p>
                Our goal is to build a foundation where
                responsibility is part of the work itself,
                not just a sentence written on a website.
              </p>

              <Link
                to="/transparency"
                className="btn btn-light"
              >
                Visit Transparency Page
                <ArrowRight size={17} />
              </Link>

            </div>

          </div>

        </div>
      </section>


      {/* ==================================================
          13. FREQUENTLY ASKED QUESTIONS
      ================================================== */}

      <section className="section section-soft home-faq-section">
        <div className="container">

          <div className="home-centered-heading">
            <span className="eyebrow">
              Questions and answers
            </span>

            <h2 className="editorial-heading">
              A little more about the Foundation.
            </h2>

            <p>
              We believe people should be able to understand
              who we are, what we hope to do and how they
              can connect with us.
            </p>
          </div>


          <div className="home-faq-list">

            {questions.map((item, index) => (

              <article
                className="home-faq-item"
                key={item.question}
              >

                <span className="home-faq-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <h3>
                    {item.question}
                  </h3>

                  <p>
                    {item.answer}
                  </p>
                </div>

              </article>

            ))}

          </div>

        </div>
      </section>


      {/* ==================================================
          14. FINAL CALL TO ACTION
      ================================================== */}

      <section className="section home-final-cta-section">
        <div className="container">

          <div className="home-final-cta">

            <div>
              <span className="eyebrow eyebrow-light">
                A better tomorrow begins with all of us
              </span>

              <h2>
                Let's make kindness, opportunity and
                responsibility part of our shared future.
              </h2>

              <p>
                Whether you want to understand our missions,
                explore volunteering, discuss a partnership
                or make a donation enquiry, we welcome
                meaningful conversations.
              </p>

              <div className="hero-actions">

                <Link
                  to="/get-involved"
                  className="btn btn-light"
                >
                  Get Involved
                  <Heart size={16} />
                </Link>

                <Link
                  to="/contact"
                  className="btn btn-outline-light"
                >
                  Contact the Foundation
                  <ArrowRight size={16} />
                </Link>

              </div>

              <small className="home-donation-note">
                The current donation form records an enquiry
                only. Online payment is not enabled.
              </small>
            </div>


            <div className="home-final-cta-art">
              <Sprout
                size={125}
                strokeWidth={0.8}
              />
            </div>

          </div>

        </div>
      </section>
    </>
  );
}


// ============================================================
// REUSABLE PAGE LAYOUT
// ============================================================

function DestinationPage({
  eyebrow,
  title,
  description,
  children,
}) {
  return (
    <>
      <PageIntro
        eyebrow={eyebrow}
        title={title}
        description={description}
      />

      <section className="section">
        <div className="container">
          {children}
        </div>
      </section>
    </>
  );
}


// ============================================================
// ABOUT PAGE
// ============================================================

function AboutPage() {
  return (
    <DestinationPage
      eyebrow="About Our Foundation"
      title="A new thought for a better tomorrow."
      description="Learn about our identity, charitable vision and commitment to responsible service."
    >
      <div className="two-col">
        <div>
          <h2>Who We Are</h2>

          <p>
            Nayi Soch Ki Nayi Udaan Foundation is a charitable
            trust established with the belief that a better
            society can be built through education,
            environmental responsibility and compassion.
          </p>

          <p>
            Our vision brings together different areas of
            public benefit. We want to encourage educational
            opportunities, greater awareness of environmental
            protection and responsible care for animals.
          </p>

          <p>
            We understand that meaningful charitable work
            requires planning, cooperation and accountability.
            Our programmes are being developed with these
            principles in mind.
          </p>
        </div>

        <div className="panel">
          <h3>Our Core Values</h3>

          <ul className="check-list">
            <li>Compassion and humanity</li>
            <li>Education and equal opportunity</li>
            <li>Environmental responsibility</li>
            <li>Animal welfare</li>
            <li>Honesty and transparency</li>
            <li>Responsible use of resources</li>
          </ul>
        </div>
      </div>

      <div className="about-statement">
        <h3>Our Guiding Belief</h3>

        <p>
          We believe that every meaningful change begins
          with a thought, grows through collective effort
          and becomes valuable through responsible action.
        </p>
      </div>

      <Link to="/journey" className="btn">
        Explore Our Journey
        <ArrowRight size={17} />
      </Link>
    </DestinationPage>
  );
}


// ============================================================
// OUR MISSIONS PAGE
// ============================================================

function MissionsPage() {
  return (
    <DestinationPage
      eyebrow="What We Stand For"
      title="Our missions. Our responsibility."
      description="Explore the five central causes that guide the Foundation's charitable vision: education, river cleanliness, animal welfare, food assistance and community support."
    >
      <div className="mission-grid">
        {missions.map((mission) => (
          <MissionCard
            key={mission.slug}
            mission={mission}
          />
        ))}
      </div>
    </DestinationPage>
  );
}


// ============================================================
// INDIVIDUAL MISSION PAGE
// ============================================================

function MissionDetailPage() {
  const { slug } = useParams();

  const mission = missions.find(
    (item) => item.slug === slug
  );

  if (!mission) {
    return <Navigate to="/missions" replace />;
  }

  return (
    <>
      <div className="detail-hero">
        <img
          src={mission.image}
          alt={mission.title}
        />

        <div className="detail-hero-shade" />

        <div className="container detail-hero-content">
          <span className="eyebrow eyebrow-light">
            Our Mission {mission.number}
          </span>

          <h1>{mission.title}</h1>

          <p>{mission.subtitle}</p>
        </div>
      </div>

      <section className="section">
        <div className="container two-col">
          <div>
            <span className="eyebrow">
              Our intention
            </span>

            <h2>{mission.subtitle}</h2>

            <p>{mission.intro}</p>

            {mission.why && (
              <>
                <h3>Why This Matters</h3>
                <p>{mission.why}</p>
              </>
            )}

            {mission.vision && (
              <>
                <h3>Our Vision</h3>
                <p>{mission.vision}</p>
              </>
            )}

            <div className="notice">
              <b>Programme Status</b>

              <p>
                This page describes the Foundation's
                charitable objectives and proposed areas
                of work. It does not claim that every
                listed activity has already been carried out.
              </p>
            </div>
          </div>

          <div className="panel">
            <h3>Areas of Focus</h3>

            {mission.areas?.map((area, index) => {
              const title = Array.isArray(area)
                ? area[0]
                : area;

              const description = Array.isArray(area)
                ? area[1]
                : "";

              return (
                <div
                  className="compact-area"
                  key={`${title}-${index}`}
                >
                  <b>{title}</b>
                  {description && <p>{description}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <h2>Be Part of This Mission</h2>

          <p>
            Explore ways to contribute your time, knowledge
            or support to the Foundation's charitable work.
          </p>

          <div className="hero-actions">
            <Link to="/get-involved" className="btn">
              Get Involved
              <ArrowRight size={17} />
            </Link>

            <Link to="/contact" className="btn btn-outline">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}


// ============================================================
// GAUSHALA PAGE
// ============================================================

function GaushalaPage() {
  return (
    <DestinationPage
      eyebrow="Animal Welfare"
      title="Gaushala and compassionate animal care"
      description="Our approach to animal welfare is guided by compassion, responsible shelter management and attention to everyday care."
    >
      <div className="two-col">
        <div>
          <h2>Care for Every Life</h2>

          <p>
            The Foundation has stated that it owns an
            existing Gaushala. The welfare of animals
            requires consistent attention and responsible
            management.
          </p>

          <p>
            Suitable fodder, clean drinking water,
            hygienic surroundings, adequate shelter
            and access to veterinary care are important
            elements of animal welfare.
          </p>

          <p>
            Information about the Gaushala's location,
            animal count and facilities will be shared
            after verification.
          </p>
        </div>

        <div className="panel">
          <h3>Our Animal Care Priorities</h3>

          <ul className="check-list">
            <li>Suitable fodder and clean water</li>
            <li>Veterinary consultation</li>
            <li>Clean shelter and hygiene</li>
            <li>Preventive care under veterinary guidance</li>
            <li>Responsible animal handling</li>
            <li>Awareness against animal cruelty</li>
          </ul>
        </div>
      </div>

      <Link
        to="/donate"
        className="btn"
      >
        Support Animal Welfare
        <Heart size={17} />
      </Link>
    </DestinationPage>
  );
}


// ============================================================
// TRANSPARENCY PAGE
// ============================================================

function TransparencyPage() {
  return (
    <DestinationPage
      eyebrow="Trust and Accountability"
      title="Transparency is part of our responsibility."
      description="We believe supporters should receive clear, honest and verifiable information about the Foundation."
    >
      <div className="two-col">
        <div>
          <h2>Our Commitment to Accountability</h2>

          <p>
            Public trust is important to every charitable
            organisation. We aim to maintain appropriate
            records, communicate responsibly and share
            verified information about our activities.
          </p>

          <p>
            We do not want to publish invented project
            figures, unverified photographs or claims
            about achievements that have not taken place.
          </p>

          <p>
            As the Foundation develops its programmes,
            relevant information and supporting documents
            can be added to this section.
          </p>
        </div>

        <div className="panel">
          <h3>Information We Aim to Share</h3>

          <ul className="check-list">
            <li>Trust registration details</li>
            <li>Approved organisational documents</li>
            <li>Programme and activity updates</li>
            <li>Financial and audit information when available</li>
            <li>Verified donation information</li>
            <li>Authentic photographs and reports</li>
          </ul>
        </div>
      </div>
    </DestinationPage>
  );
}


// ============================================================
// GET INVOLVED PAGE
// ============================================================

function GetInvolvedPage() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', interest: 'General volunteering', availability: 'Flexible', message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const updateField = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setSuccess('');
    setError('');
    try {
      const response = await api.post('/volunteers', form);
      setSuccess(response.data.message || 'Thank you. Your application has been received.');
      setForm({ name: '', email: '', phone: '', interest: 'General volunteering', availability: 'Flexible', message: '' });
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'We could not submit your application. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DestinationPage
      eyebrow="Become a Part of Our Journey"
      title="Your time, skills and ideas can make a difference."
      description="A stronger community grows when people bring their knowledge, energy and willingness to help."
    >
      <div className="home-help-grid">
        <article className="home-help-card">
          <BookOpen size={28} />
          <h3>Education Volunteers</h3>
          <p>Teachers, students and education professionals can share ideas about learning support, educational resources and student development.</p>
        </article>
        <article className="home-help-card">
          <Leaf size={28} />
          <h3>Environmental Volunteers</h3>
          <p>People interested in nature and conservation can explore opportunities related to environmental awareness and community participation.</p>
        </article>
        <article className="home-help-card">
          <PawPrint size={28} />
          <h3>Animal Care Professionals</h3>
          <p>Veterinarians and people with relevant animal-care experience can contribute knowledge about responsible animal welfare.</p>
        </article>
      </div>

      <div className="get-involved-form-layout">
        <div className="get-involved-form-copy">
          <span className="eyebrow">TAKE THE NEXT STEP</span>
          <h2 className="editorial-heading">Tell us how you would like to contribute.</h2>
          <p>Share a few details about yourself, the area that interests you and when you may be available. The Foundation team can review your application and contact you about suitable opportunities.</p>
          <ul className="rich-list">
            <li><CheckCircle2 /> You can express interest in volunteering, professional support or community partnerships.</li>
            <li><CheckCircle2 /> Your application is sent directly to the Foundation's admin panel.</li>
            <li><CheckCircle2 /> Submitting this form does not create any financial commitment.</li>
          </ul>
        </div>

        <form className="form-card get-involved-form" onSubmit={handleSubmit}>
          <h3>Get Involved</h3>
          <p className="form-intro">All fields marked with * are required.</p>
          <div className="form-two-fields">
            <label>Full name *<input type="text" value={form.name} onChange={(event) => updateField('name', event.target.value)} placeholder="Your name" maxLength="120" required /></label>
            <label>Email address *<input type="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} placeholder="you@example.com" maxLength="180" required /></label>
          </div>
          <div className="form-two-fields">
            <label>Phone number<input type="tel" value={form.phone} onChange={(event) => updateField('phone', event.target.value)} placeholder="Your contact number" maxLength="40" /></label>
            <label>Area of interest *
              <select value={form.interest} onChange={(event) => updateField('interest', event.target.value)} required>
                <option>General volunteering</option>
                <option>Education and learning support</option>
                <option>River cleanliness and environment</option>
                <option>Gaushala and animal welfare</option>
                <option>Anna Seva and food support</option>
                <option>Helping Hand and community support</option>
                <option>Professional or institutional partnership</option>
                <option>Other</option>
              </select>
            </label>
          </div>
          <label>Availability
            <select value={form.availability} onChange={(event) => updateField('availability', event.target.value)}>
              <option>Flexible</option><option>Weekdays</option><option>Weekends</option><option>Occasional events</option><option>Remote / online</option>
            </select>
          </label>
          <label>Tell us about your skills or ideas<textarea rows="4" maxLength="3000" value={form.message} onChange={(event) => updateField('message', event.target.value)} placeholder="How would you like to help?" /></label>
          {success && <p className="success-msg" role="status">{success}</p>}
          {error && <p className="error-msg" role="alert">{error}</p>}
          <button className="btn get-involved-submit" type="submit" disabled={submitting}>{submitting ? 'Submitting…' : 'Send my application'} <ArrowRight size={17} /></button>
          <small>Your information will be used by the Foundation to respond to your application.</small>
        </form>
      </div>
    </DestinationPage>
  );
}

// ============================================================
// DONATE PAGE
// ============================================================

function DonatePage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', amount: '', mission: 'general', message: '', anonymous: false });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const updateField = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setSuccess('');
    setError('');
    try {
      const response = await api.post('/donations', { ...form, amount: Number(form.amount) });
      setSuccess(response.data.message || 'Your donation enquiry has been recorded.');
      setForm({ name: '', email: '', phone: '', amount: '', mission: 'general', message: '', anonymous: false });
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'We could not record your donation enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DestinationPage
      eyebrow="Support Our Charitable Objectives"
      title="Be a part of positive change."
      description="Your interest in supporting the Foundation's charitable objectives is appreciated. We believe every contribution must be handled responsibly."
    >
      <div className="donate-enquiry-layout">
        <div className="donate-enquiry-copy">
          <h2>Where Your Support May Be Directed</h2>
          <p>The Foundation's charitable objectives include education, river cleanliness, animal welfare and other areas of public benefit.</p>
          <p>Support may be considered for general charitable purposes or specific initiatives, subject to the Foundation's requirements and available programme plans.</p>
          <div className="notice donate-notice"><strong>Important information</strong><p>Online payments are not enabled on this website. This form records a donation enquiry or pledge only. No money is collected and no payment receipt is generated.</p></div>
          <p className="small-note">Any 80G tax benefit is subject to valid approval and applicable legal conditions. Please wait for verified contribution instructions from the Foundation.</p>
        </div>

        <form className="form-card donation-form" onSubmit={handleSubmit}>
          <h3>Donation Enquiry</h3>
          <p className="form-intro">Share your intended contribution. The Foundation will respond with verified information.</p>
          <label>Full name *<input type="text" value={form.name} onChange={(event) => updateField('name', event.target.value)} maxLength="120" required /></label>
          <div className="form-two-fields">
            <label>Email address *<input type="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} maxLength="180" required /></label>
            <label>Phone number<input type="tel" value={form.phone} onChange={(event) => updateField('phone', event.target.value)} maxLength="40" /></label>
          </div>
          <div className="form-two-fields">
            <label>Intended contribution (₹) *<input type="number" min="1" step="1" value={form.amount} onChange={(event) => updateField('amount', event.target.value)} placeholder="Enter amount" required /></label>
            <label>Purpose
              <select value={form.mission} onChange={(event) => updateField('mission', event.target.value)}>
                <option value="general">General charitable purposes</option><option value="education">Education</option><option value="rivers">River cleanliness</option><option value="gaushala">Gaushala and animal welfare</option>
              </select>
            </label>
          </div>
          <label>Message (optional)<textarea rows="3" maxLength="2000" value={form.message} onChange={(event) => updateField('message', event.target.value)} placeholder="Any details you would like to share" /></label>
          <label className="checkbox-label"><input type="checkbox" checked={form.anonymous} onChange={(event) => updateField('anonymous', event.target.checked)} /> I prefer not to have my name used in public acknowledgements.</label>
          {success && <p className="success-msg" role="status">{success}</p>}
          {error && <p className="error-msg" role="alert">{error}</p>}
          <button className="btn" type="submit" disabled={submitting}>{submitting ? 'Submitting…' : 'Submit donation enquiry'} <Heart size={17} /></button>
          <small>Submitting this form does not transfer funds. Do not send money to personal accounts or unverified payment links.</small>
        </form>
      </div>
    </DestinationPage>
  );
}

// ============================================================
// CONTACT PAGE
// ============================================================

function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const updateField = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setSuccess('');
    setError('');
    try {
      const response = await api.post('/contacts', form);
      setSuccess(response.data.message || 'Thank you. Your message has been received.');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'We could not send your message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DestinationPage
      eyebrow="Get in Touch"
      title="We welcome meaningful conversations."
      description="Contact the Foundation for general enquiries, volunteering interest or potential partnerships."
    >
      <div className="contact-page-layout">
        <div className="contact-page-copy">
          <h2>Connect With Us</h2>
          <p>Whether you would like to learn more about our charitable objectives, discuss a possible collaboration or express an interest in participating, we welcome your enquiry.</p>
          <div className="panel contact-organisation-panel">
            <h3>Registered Organisation</h3>
            <p>{organisation?.name || 'Nayi Soch Ki Nayi Udaan Foundation'}</p>
            <p>{organisation?.registeredOffice || 'Registered office details to be confirmed.'}</p>
            <p className="small-note">Your message will be available to the authorised administrator in the website dashboard.</p>
          </div>
          <Link to="/get-involved" className="btn">Explore Volunteering <ArrowRight size={17} /></Link>
        </div>

        <form className="form-card contact-form" onSubmit={handleSubmit}>
          <h3>Send an Enquiry</h3>
          <div className="form-two-fields">
            <label>Full name *<input type="text" value={form.name} onChange={(event) => updateField('name', event.target.value)} maxLength="120" required /></label>
            <label>Email address *<input type="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} maxLength="180" required /></label>
          </div>
          <label>Phone number<input type="tel" value={form.phone} onChange={(event) => updateField('phone', event.target.value)} maxLength="40" /></label>
          <label>Subject<input type="text" value={form.subject} onChange={(event) => updateField('subject', event.target.value)} maxLength="180" placeholder="What is your enquiry about?" /></label>
          <label>Message *<textarea rows="5" maxLength="3000" value={form.message} onChange={(event) => updateField('message', event.target.value)} required placeholder="Write your message here…" /></label>
          {success && <p className="success-msg" role="status">{success}</p>}
          {error && <p className="error-msg" role="alert">{error}</p>}
          <button className="btn" type="submit" disabled={submitting}>{submitting ? 'Sending…' : 'Send message'} <ArrowRight size={17} /></button>
        </form>
      </div>
    </DestinationPage>
  );
}

// ============================================================
// OTHER INITIATIVES PAGE
// ============================================================

function OtherInitiativesPage() {
  return (
    <DestinationPage
      eyebrow="Our Wider Charitable Vision"
      title="Other areas where we hope to contribute."
      description="The Trust Deed describes a wider range of charitable objectives that may be explored as resources and circumstances permit."
    >
      <div className="other-grid">
        {otherInitiatives.map(([title, description]) => (
          <article
            className="other-card"
            key={title}
          >
            <span className="icon-bubble">
              <HandHeart />
            </span>

            <h3>{title}</h3>

            <p>{description}</p>

            <span className="status-pill">
              Charitable objective
            </span>
          </article>
        ))}
      </div>
    </DestinationPage>
  );
}


// ============================================================
// FOUNDATION JOURNEY PAGE
// ============================================================

function JourneyPage() {
  return (
    <DestinationPage
      eyebrow="Our Journey"
      title="Every meaningful journey begins somewhere."
      description="Follow the Foundation's establishment and its current programme-development stage."
    >
      <div className="timeline">
        <div className="timeline-item">
          <span>2025</span>

          <div>
            <h3>Foundation Established</h3>

            <p>
              The Foundation's charitable objectives
              were set out in its Trust Deed.
            </p>
          </div>
        </div>

        <div className="timeline-item">
          <span>Present</span>

          <div>
            <h3>Programme Development</h3>

            <p>
              Education and river-cleanliness activities
              are being developed. The Foundation has
              stated that it owns an existing Gaushala.
            </p>
          </div>
        </div>

        <div className="timeline-item">
          <span>Looking Ahead</span>

          <div>
            <h3>Responsible Implementation</h3>

            <p>
              Verified activities, partnerships and
              programme updates will be shared as
              work progresses.
            </p>
          </div>
        </div>
      </div>
    </DestinationPage>
  );
}


// ============================================================
// NOT FOUND PAGE
// ============================================================

function NotFoundPage() {
  return (
    <DestinationPage
      eyebrow="404"
      title="This page could not be found."
      description="The address may be incorrect or the page may have moved."
    >
      <Link to="/" className="btn">
        Return to Homepage
        <ArrowRight size={17} />
      </Link>
    </DestinationPage>
  );
}


// ============================================================
// MAIN APP COMPONENT AND ROUTES
// ============================================================

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <>
      {!isAdminRoute && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/missions" element={<MissionsPage />} />
        <Route path="/missions/cleanliness" element={<Cleanliness />} />
        <Route path="/missions/helping-hand" element={<HelpingHand />} />
        <Route path="/missions/education" element={<Education />} />
        <Route path="/missions/gaushala-seva" element={<GaushalaSeva />} />
        <Route path="/missions/anna-seva" element={<AnnaSeva />} />
        <Route path="/missions/:slug" element={<MissionDetailPage />} />
        <Route path="/transparency" element={<TransparencyPage />} />
        <Route path="/get-involved" element={<GetInvolvedPage />} />
        <Route path="/volunteer" element={<Navigate to="/get-involved" replace />} />
        <Route path="/donate" element={<DonatePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/other-initiatives" element={<OtherInitiativesPage />} />
        <Route path="/journey" element={<JourneyPage />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/*" element={<AdminPanel />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      {!isAdminRoute && <Footer />}
    </>
  );
}

export default App;

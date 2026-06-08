"use client"
import { motion } from "framer-motion";
import { Card, CardBody } from "@heroui/react";
import "./style.css";
import { style } from "framer-motion/client";

const streams = [
  {
    title: "Science",
    count: 2067,
    width: "95%",
  },
  {
    title: "Engineering",
    count: 1773,
    width: "82%",
  },
  {
    title: "Arts",
    count: 1266,
    width: "65%",
  },
  {
    title: "Paramedical",
    count: 622,
    width: "38%",
  },
  {
    title: "Diploma",
    count: 471,
    width: "28%",
  },
  {
    title: "Professional",
    count: 122,
    width: "12%",
  },
];

const schoolType = [
  {
    title: "Government",
    value: "4512",
  },
  {
    title: "Government Aided",
    value: "1382",
  },
  {
    title: "Private",
    value: "509",
  },
];

const impact = [
  {
    value: "95,952+",
    title: "Applications",
  },
  {
    value: "29,001+",
    title: "Shortlisted",
  },
  {
    value: "6,402+",
    title: "Selected",
  },
  {
    value: "18,969+",
    title: "House Visits",
  },
  {
    value: "83%",
    title: "First Generation",
  },
  {
    value: "10%",
    title: "Orphaned",
  },
  {
    value: "34%",
    title: "Single Parent",
  },
];

const milestones = [
  {
    year: "2006",
    title: "Registered",
    desc: "Public Charitable Organisation",
  },
  {
    year: "2007",
    title: "School Adopted",
    desc: "Educational support initiative",
  },
  {
    year: "2008",
    title: "Learning Centre",
    desc: "Rural learning programme",
  },
  {
    year: "2010",
    title: "Vidhai Started",
    desc: "Scholarship programme",
  },
  {
    year: "2015",
    title: "Industry Connect",
    desc: "Career mentoring",
  },
  {
    year: "2020",
    title: "Covid Relief",
    desc: "Digital education support",
  },
  {
    year: "2023",
    title: "Fellowship",
    desc: "School empowerment",
  },
  {
    year: "2025",
    title: "Future Vision",
    desc: "Transforming futures",
  },
];

const stats = [
  {
    number: "19+",
    title: "Years",
  },
  {
    number: "25,000+",
    title: "Students",
  },
  {
    number: "100+",
    title: "Schools",
  },
  {
    number: "50+",
    title: "Communities",
  },
];

const achievers = [
  {
    name: "Dr. Krishnaveni",
    batch: "Vidhai Batch - 2011",
    image: "assets/images/vidhai/achivement1.jpeg",
    description:
      "From a farming family to serving the nation as an Army Doctor."
  },
  {
    name: "Mr. Kumaravel A",
    batch: "Vidhai Batch - 2011",
    image: "assets/images/vidhai/achivement2.jpeg",
    description:
      "First graduate in family. Now working in Fleet Management."
  }
];

const footprintStats = [
  {
    number: "25+",
    label: "Districts",
    icon: "📍",
  },
  {
    number: "1000+",
    label: "Villages",
    icon: "🏡",
  },
  {
    number: "1.5 Lakh+",
    label: "Lives Impacted",
    icon: "👨‍👩‍👧‍👦",
  
  },
];

const programmeComponents = [
  {
    icon: "🎓",
    title: "Scholarship Support",
  },
  {
    icon: "📚",
    title: "Academic Support",
  },
  {
    icon: "🤝",
    title: "Mentorship & Guidance",
  },
  {
    icon: "📈",
    title: "Skill Building",
  },
  {
    icon: "💼",
    title: "Career Support",
  },
  {
    icon: "🌱",
    title: "Holistic Development",
  },
];

const fundingOptions = [
  {
    title: "Sponsor a Student",
    amount: "₹30,000",
    description:
      "Support one student's higher education journey.",
  },
  {
    title: "Sponsor a School",
    amount: "₹2 Lakhs",
    description:
      "Enable learning resources for an entire school.",
  },
  {
    title: "Corporate Partnership",
    amount: "Custom",
    description:
      "Create large-scale educational impact together.",
  },
];

export default function Home() {
  return (
    <main>

      <section className="hero-section">
        <div className="hero-content">
          <motion.div className="left" initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}>
            <motion.h1 className="title"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}>
              VIDHAI
            </motion.h1>

            <motion.h2 className="poori" 
            initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}>
             Programme
            </motion.h2>

            <motion.p className="description"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}>
              Together We Empower Futures
            </motion.p>

            <motion.div className="btn-group"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}>
              <button>Support Student</button>
              <button>Explore Journey</button>
            </motion.div>

          </motion.div>

          < motion.div className="right"
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2 }}
          >

            <img src="assets/images/vidhai/agaram-donation-image.webp" alt="agaram-donation-image.webp" />

          </motion.div>
        </div>
      </section>

      <div className="stats-section">

        <Card className="stat-card">
          <CardBody>
            <h2>6400+</h2>
            <p>Students Supported</p>
          </CardBody>
        </Card>

        <Card className="stat-card">
          <CardBody>
            <h2>4500+</h2>
            <p>Graduates</p>
          </CardBody>
        </Card>

        <Card className="stat-card">
          <CardBody>
            <h2>1700+</h2>
            <p>Currently Studying</p>
          </CardBody>
        </Card>

        <Card className="stat-card">
          <CardBody>
            <h2>15+</h2>
            <p>Years Impact</p>
          </CardBody>
        </Card>

      </div>
      <section className="journey-section">

        <div className="section-title">
          <span className="number-box">02</span>
          <h2>Vidhai Journey (2010 - 2025)</h2>
        </div>

        <div className="journey-grid">

          <div className="journey-card">
            <img className="journey" src="assets/images/vidhai/college_1.jpeg" alt="college_1" style={{padding:0,}} />
          </div>
          <div>
            <h1 className="font"><b>Our Vision</b></h1>
            <p className="font" style={{ fontSize: 30, color: "black" }}>
              To bring about a significant positive change in the socioeconomic status of the rural society by offering quality education to the deserving individual.
            </p>
          </div>

          <div>
            <h3 className="font"><b>Our Mission</b></h3>
            <p className="font" style={{ fontSize: 30, color: "black" }}>
              Strive to bridge the gap between deserving candidates and quality education Build a new generation of responsible youth with education, values, commitment and dedication to society.
            </p>
          </div>

          <div className="journey-card">
            <img className="journey" src="assets/images/vidhai/Surya Agaram.jpg" alt="Surya Agaram.jpg" style={{ height: 400, width: 800,padding:0 }} />
            <div className="year-badge">
              Initiated in 2010
            </div>
          </div>
        </div>
      </section>

      <div className="about-card">
        <h3 className="font" style={{ fontSize: 45, paddingLeft: 600 }}>About Vidhai</h3>

        <p style={{ fontSize: 20, paddingLeft: 300 }}>
          Agaram has been working in the field of
          education for the past 15+ years and
          empowering students.
        </p>
        <div className="about-stats">

          <div style={{ paddingLeft: 400 }}>
            <h4>6400+</h4>
            <span>Students</span>
          </div>

          <div style={{ paddingLeft: 100, paddingRight: 130 }}>
            <h4>4500+</h4>
            <span>Graduates</span>
          </div>

          <div style={{ paddingRight: 350 }}>
            <h4>1700+</h4>
            <span>Studying</span>
          </div>
        </div>
      </div>
      <section className="journey">

        <div className="title">
          <span style={{padding:7}}>03</span>
          <div>
            <h2>15 Years of Vidhai Journey</h2>
            <p>From thousands of applications to life changing opportunities.</p>
          </div>
        </div>

        <div className="cards">

          <div className="card">
            <h1>95,952+</h1>
            <p>Applications Received</p>
          </div>

          <div className="card">
            <h1>29,001+</h1>
            <p>Shortlisted for Interview</p>
          </div>

          <div className="center">

            <img
              src="/assets/images/vidhai/students.webp"
              alt="students"
            />

            <div className="overlay">
              <h1>6402+</h1>
              <p>Students Selected</p>
            </div>

          </div>

          <div className="card">
            <h1>18,969+</h1>
            <p>House Visits Completed</p>
          </div>

          <div className="card" style={{ padding: 21.9}}>
            <h1>83%</h1>
            <p style={{fontSize:15}}>First Generation Students</p>
          </div>

          <div className="card">
            <h1>10%</h1>
            <p>Orphaned Children</p>
          </div>

          <div className="card">
            <h1>34%</h1>
            <p>Single Parent Households</p>
          </div>

        </div>

        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="wave"
        >

          <path
            d="
            M0,60
            C150,100
            300,20
            450,60

            S750,100
            900,60

            S1050,20
            1200,60
            "
          />

        </svg>
      </section>


      <div className="impactPage">

        <div className="blob blob1"></div>
        <div className="blob blob2"></div>


        <section className="header">

          <div className="numberBox">
            04
          </div>

          <div>

            <h1>
              Vidhai Project Impact
            </h1>

            <p>
              Empowering students.
              Strengthening communities.
              Transforming futures.
            </p>

          </div>

        </section>


        <section className="mainGrid">

          <Card className="glassCard">

            <CardBody>

              <h2>
                Streamwise Count
              </h2>

              {streams.map((item) => (

                <div
                  className="streamItem"
                  key={item.title}
                >

                  <div className="streamTop">

                    <span>
                      {item.title}
                    </span>

                    <span>
                      {item.count}
                    </span>

                  </div>

                  <div className="progress">

                    <div
                      className="progressFill"
                      style={{
                        width: item.width,
                      }}
                    ></div>

                  </div>

                </div>

              ))}

            </CardBody>

          </Card>


          <div className="donutContainer">

            <h2>
              School Type
            </h2>

            <div className="donut">

              <div className="innerCircle">

                <h1>
                  VIDHAI
                </h1>

                <p>
                  IMPACT
                </p>

              </div>

            </div>

          </div>

          <div className="schoolContainer">

            {schoolType.map((item) => (

              <Card
                key={item.title}
                className="schoolCard"
              >

                <CardBody>

                  <h3>
                    {item.title}
                  </h3>

                  <h1>
                    {item.value}
                  </h1>

                </CardBody>

              </Card>

            ))}

          </div>

          <Card className="quoteCard">

            <CardBody>

              <div>

                <h2 style={{ padding: 8 }}>
                  Education is the most powerful tool which you can use to change the world.
                </h2>

                <p>
                  — Nelson Mandela
                </p>

              </div>

              <img
                src="/assets/images/vidhai/student2.png"
                alt="students2"
              />

            </CardBody>

          </Card>

        </section>

        <section className="impactSection">

          <h2>
            Impact In Numbers
          </h2>

          <div className="impactGrid">

            {impact.map((item) => (

              <Card
                key={item.title}
                className="impactCard"
              >

                <CardBody>

                  <h1>
                    {item.value}
                  </h1>

                  <p>
                    {item.title}
                  </p>

                </CardBody>

              </Card>

            ))}

          </div>

        </section>
      </div>





    <section className="milestonePage">
      

      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      <div className="leaf leaf1"></div>
      <div className="leaf leaf2"></div>

      <section className="topSection">

        <div>

          <div className="titleRow">

            <div className="badge">
              05
            </div>

            <div>
              <h2>
                Key Milestones
              </h2>

            </div>

          </div>

          <p className="subtitle">
            A journey of impact, education,
            empowerment and transformation.
          </p>

        </div>

        <div className="studentSide">

          <div className="circleBg"></div>

          <img
            src="assets/images/vidhai/student2.png"
            alt="student2" style={{ borderRadius:500}}
          />

        </div>

      </section>


      <section className="timelineSection">

        <div className="timelineLine"></div>

        {milestones.map((item, index) => (

          <Card
            key={item.year}
            className={`timeCard ${
              index % 2 == 0
                ? "topCard"
                : "bottomCard"
            }`}
          >

            <CardBody>

              <div className="dot"></div>

              <h1>
                {item.year}
              </h1>

              <h3>
                {item.title}
              </h3>

              <p>
                {item.desc}
              </p>

            </CardBody>

          </Card>

        ))}

      </section>
      <div className="journeyEnd">

  <div className="endCircle">
    🌟
  </div>

  <h2>
    Journey Continues...
  </h2>

</div>

      <div className="achievementBanner">

  <div>
    <h2>
      19 Years of Impact
    </h2>

    <p>
      Empowering thousands of students through education.
    </p>
  </div>

  <button>
    Learn More
  </button>

</div>

      <section className="statsSection">

        {stats.map((item) => (

          <Card
            className="statCard"
            key={item.title}
          >

            <CardBody>

              <div className="iconCircle">

                ⭐

              </div>

              <h1>
                {item.number}
              </h1>

              <p>
                {item.title}
              </p>

            </CardBody>

          </Card>

        ))}

      </section>

    </section>



    <section className="successSection">

      {/* Background */}

      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      {/* Left Side */}

      <div className="leftContent">

        <div className="numberBox">
          06
        </div>

        <h1>
          Together,
          <br />
          <span>
            We Empower
            Futures
          </span>
        </h1>

        <p>
          From classrooms to communities,
          we nurture potential and build
          a brighter tomorrow.
        </p>

        <div className="heartIcon">
          ♡
        </div>

      </div>


      <div className="storiesGrid">

        {achievers.map((person) => (

          <Card
            key={person.name}
            className="storyCard"
          >

            <CardBody>

              <img
                src={person.image}
                className="storyImage"
                alt=""
              />

              <div className="storyContent">

                <h2>
                  {person.name}
                </h2>

                <span className="batchTag">
                  {person.batch}
                </span>

                <p>
                  {person.description}
                </p>

              </div>

            </CardBody>

          </Card>

        ))}

      </div>

      <Card className="impactCard">

        <CardBody>

          <h2>
            Agaram Footprints
            <br />
            In Tamil Nadu
          </h2>

          <div className="impactStat">

            <h1>
              25+
            </h1>

            <span>
              Districts
            </span>

          </div>

          <div className="impactStat">

            <h1>
              1000+
            </h1>

            <span>
              Villages
            </span>

          </div>

          <div className="impactStat">

            <h1>
              1.5 Lakh+
            </h1>

            <span>
              Lives Impacted
            </span>

          </div>

          <img
            src="assets/images/vidhai/tamilnadu-png"
            className="mapImage"
            alt=""
          />

        </CardBody>

      </Card>

    </section>

    <section className="footprintSection">

  

      <div className="mapBlob"></div>

      {/* Left */}

      <div className="footprintContent">

        <div className="sectionBadge">
          07
        </div>

        <h1>
          Agaram Footprints
          <br />
          <span>
            In Tamil Nadu
          </span>
        </h1>

        <p>
          Creating educational impact
          across districts, villages and
          communities throughout Tamil Nadu.
        </p>

        <div className="footprintGrid">

          {footprintStats.map((item) => (

            <Card
              key={item.label}
              className="footprintStatCard"
            >

              <CardBody>

                <div className="statIcon">
                  {item.icon}
                </div>

                <h2>
                  {item.number}
                </h2>

                <p>
                  {item.label}
                </p>

              </CardBody>

            </Card>

          ))}

        </div>

      </div>

      {/* Right */}

      <Card className="mapCard">

        <CardBody>

          <div className="mapWrapper">

            <img
              src="assets/images/vidhai/image.png"
              alt="image"
              className="tamilnaduMap"
            />

          </div>

        </CardBody>

      </Card>

    </section>
    <section className="programmeSection">

  <div className="waveBlob"></div>

  <div className="programmeHeader">

    <div className="sectionBadge">
      08
    </div>

    <div>

      <h1>
        Vidhai Programme
        <span>
          Components
        </span>
      </h1>

      <p>
        Comprehensive support system designed
        to empower students academically,
        professionally and personally.
      </p>

    </div>

  </div>

  <div className="componentGrid">

    {programmeComponents.map((item) => (

      <Card
        key={item.title}
        className="componentCard"
      >

        <CardBody>

          <div className="componentIcon">

            {item.icon}

          </div>

          <h3>
            {item.title}
          </h3>

        </CardBody>

      </Card>

    ))}

  </div>

</section>
    <section className="supportSection">

  <div className="supportBlob"></div>

  <div className="supportHeader">

    <div className="sectionBadge">
      09
    </div>

    <div>

      <h1>
        Support The
        <span>
          Mission
        </span>
      </h1>

      <p>
        Every contribution creates an
        opportunity for a deserving student.
      </p>

    </div>

  </div>

  <div className="fundingGrid">

    {fundingOptions.map((item) => (

      <Card
        key={item.title}
        className="fundingCard"
      >

        <CardBody>

          <h2>
            {item.title}
          </h2>

          <div className="price">

            {item.amount}

          </div>

          <p>
            {item.description}
          </p>

          <button className="supportBtn">
            Contribute
          </button>

        </CardBody>

      </Card>

    ))}

  </div>

  <div className="ctaSection">

    <h2>
      Together We Can Transform Futures
    </h2>

    <p>
      Join us in empowering students
      through education and opportunity.
    </p>

    <button className="partnerBtn">
      Partner With Us
    </button>

  </div>

</section>

    </main>
  );
}

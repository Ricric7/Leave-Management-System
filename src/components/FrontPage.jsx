import 'bootstrap/dist/css/bootstrap.min.css'
import '../css/FrontPage.css'
import banner from '../assets/nit3.jpg'

function FrontPage() {
  return (
    <div className="frontpage">

      {/* Hero Section */}
      <section className="hero d-flex align-items-center justify-content-center text-center" 
        style={{ backgroundImage: `url(${banner})` }}>
        <div className="overlay">
          <h1 className="hero-title">National Institute of Technology Sikkim</h1>
          <p className="hero-subtitle">Leave Management System</p>
        </div>
      </section>

      {/* Features Section */}
      <section className="features py-5">
        <div className="container">
          <h2 className="section-title mb-5">Key Features</h2>
          <div className="row g-4">
            
            <div className="col-md-6 col-lg-3">
              <div className="card feature-card h-100 text-center">
                <div className="card-body">
                  <h5 className="card-title">Apply Leave</h5>
                  <p className="card-text">Faculty can apply for leave seamlessly with required details.</p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card feature-card h-100 text-center">
                <div className="card-body">
                  <h5 className="card-title">Approval Workflow</h5>
                  <p className="card-text">Professors’ leaves go to HOD, HODs’ leaves go to the Director.</p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card feature-card h-100 text-center">
                <div className="card-body">
                  <h5 className="card-title">Leave History</h5>
                  <p className="card-text">Track all past leave applications and approval statuses.</p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className="card feature-card h-100 text-center">
                <div className="card-body">
                  <h5 className="card-title">Notifications</h5>
                  <p className="card-text">Get notified instantly when your leave is approved or rejected.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer text-center py-3">
        <p>© 2025 NIT Sikkim | Leave Management System</p>
      </footer>

    </div>
  )
}

export default FrontPage

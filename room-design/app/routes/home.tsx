import React from 'react';
import Navbar from "../../Components/Navbar";
import {ArrowRight, ArrowUpRight, Camera, Clock, FileUp, Layers, Upload} from "lucide-react";
import Button from "../../Components/ui/Button";

const Home = () => {
    return (
        <div className="home">
            <Navbar />
            <section className="hero">
               <div className="announce">
                   <div className="dot">
                       <div className="pulse"></div>

                   </div>
                   <p> Introducing Room Design 2D</p>

               </div>
                <h1>Build your thoughts into Beautiful visualizations</h1>
                <p className="subtitle">
                    Transform your ideas into stunning 3D models effortlessly.
                    Upload your designs, and let our AI do the rest.
                </p>
                <div className="actions">
                    <a href="#upload" className="cta">Start Building
                    <ArrowRight className="icon"/></a>
                    <Button size="lg" variant="outline" className="demo">Learn More</Button>
                </div>
                <div className="upload-shell" id="upload">
                    <div className="grid-overlay"/>
                    <div className="upload-card">
                        <div className="upload-head">
                            <div className="upload-icon">

                                <FileUp className="icon" />
                            </div>
                            <h3>Upload Your Floor Designs</h3>
                            <p>Supports .jpg, .png formats upto 10MB</p>
                        </div>
                        <p>Upload Images</p>
                    </div>
                </div>

            </section>
            <section className="projects">
                <div className="section-inner">
                    <div className="section-head">
                        <div className="copy">
                            <h2>Projects</h2>
                            <p>Explore our collection of stunning 3D models created by our AI.</p>
                        </div>
                    </div>
                    <div className="projects-grid">
                        <div className="project-card group">
                            <div className="preview">
                                <img src="https://roomify-mlhuk267-dfwu1i.puter.site/projects/1770803585402/rendered.png"
                                     alt="Project" />
                                <div className="badge">
                                    <span>Community</span>
                                </div>
                            </div>
                            <div className="card-body">
                                <div>
                                    <h3>Project XXXXXXXX</h3>
                                    <div className="meta">
                                        <Clock size={16} />
                                        <span>{new Date('01.01.2026').toLocaleDateString()}</span>
                                        <span>By Manisha</span>
                                    </div>
                                </div>
                                <div className="arrow">
                                    <ArrowUpRight size={18} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Home;
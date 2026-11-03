import React from "react";
import "./home.css";
import menuHome from '../../assets/home/menu-home.jpg'; 
import menuRate from '../../assets/home/menu-rate.jpg'; 
import menuTask from '../../assets/home/menu-task.jpg'; 
import headImg from '../../assets/home/head1.jpg';
import userHead from '../../assets/home/userhead.jpg';
import taskDate from '../../assets/home/date.jpg'; 

interface MenuItem {
  id: number;
  title: string;
  icon: string;
  badge?: number;
  children?: MenuItem[];
}

interface MenuListProps {
  items: MenuItem[];
}

const Home = () => {
    return (
        <>
            <section className="home">
                <div className="home-container2">
                    <div className="home-menu-box">
                        <div className="menu-01">
                            <div><img src={headImg} alt="logo" className="menu-img"></img></div>
                            <div className="head-title">
                                <div className="title-01">Library Duty</div>
                                <div className="title-02">Assignment system</div>
                            </div>
                        </div>
                        <div className="menu-02">
                            <div className="menu-list">
                                <div className="menu-item">
                                    <div className="menu-item-01">
                                        <img src={menuHome} alt="Home" className="menu-item-img"></img>
                                    </div>
                                    <div className="menu-item-02">Home</div>
                                </div>
                                <div className="menu-item">
                                    <div className="menu-item-01">
                                        <img src={menuRate} alt="Home" className="menu-item-img"></img>
                                    </div>
                                    <div className="menu-item-02">Rate Student Performance</div>
                                </div>
                                <div className="menu-item">
                                    <div className="menu-item-01">
                                        <img src={menuTask} alt="Home" className="menu-item-img"></img>
                                    </div>
                                    <div className="menu-item-02">View Task Schedule</div>
                                </div>
                            </div>
                        </div>
                        <div className="menu-03">
                            <div className="logout-01">
                                Admin 's name
                            </div>
                            <div className="logout-01">
                                Admin 's email
                            </div>
                            <div className="logout-02">
                                Log out
                            </div>
                        </div>
                    </div>
                    <div className="home-right-box">
                        <div className="right-hello">Hello，Admin</div>
                        <div className="right-rating">
                            <div className="rating-01">
                                Pending Performance Ratings
                                <div className="rating-btn">Rating</div>
                            </div>
                            <div className="rating-02">
                                <div className="rating-03">
                                    <div className="rating-date">Date : 25/12/2025</div>
                                    <div className="rating-duty">Duty Task ：Book Shelving</div>
                                </div>
                                <div className="rating-04"></div>
                                <div className="rating-05">
                                    <div className="rating-06">
                                        Student Name : Student Name
                                    </div>
                                </div>
                            </div>

                        </div>
                        <div className="right-con-box">
                            <div className="right-assigned">
                                <div className="assigned-01">
                                    Today's Assigned Student
                                </div>
                                <div className="assigned-02">
                                    <div className="assigned-item">
                                        <div className="assigned-item-01">
                                            <img src={userHead} alt="StudentName" className="assigned-item-img"></img>
                                        </div>
                                        <div className="assigned-item-02">Student Name</div>
                                    </div>
                                    <div className="assigned-item">
                                        <div className="assigned-item-01">
                                            <img src={userHead} alt="StudentName" className="assigned-item-img"></img>
                                        </div>
                                        <div className="assigned-item-02">Student Name</div>
                                    </div>
                                    <div className="assigned-item">
                                        <div className="assigned-item-01">
                                            <img src={userHead} alt="StudentName" className="assigned-item-img"></img>
                                        </div>
                                        <div className="assigned-item-02">Student Name</div>
                                    </div>
                                </div>
                            </div>
                            <div className="right-task">
                                <div className="task-01">Recent Task completions</div>
                                <div className="task-02">
                                    <div className="task-item">
                                        <div className="task-item-box">
                                            <div className="task-item-01">
                                                <img src={taskDate} className="task-item-img"></img>
                                            </div>
                                            <div className="task-item-02">22 Dec</div>
                                        </div>
                                        <div className="task-item-03">Done</div>
                                    </div>
                                    <div className="task-item-line"></div>
                                    <div className="task-item">
                                        <div className="task-item-box">
                                            <div className="task-item-01">
                                                <img src={taskDate} className="task-item-img"></img>
                                            </div>
                                            <div className="task-item-02">25 Dec</div>
                                        </div>
                                        <div className="task-item-03">Undone</div>
                                    </div>
                                    <div className="task-item-line"></div>
                                    <div className="task-item">
                                        <div className="task-item-box">
                                            <div className="task-item-01">
                                                <img src={taskDate} className="task-item-img"></img>
                                            </div>
                                            <div className="task-item-02">26 Dec</div>
                                        </div>
                                        <div className="task-item-03">Undone</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Home
import { Link } from 'react-router-dom';


export const BlogCard = ({ blog }) => {
    return (
        <div className="col-lg-4 col-md-6 col-sm-6 mt-4">
            <div className="blog__item">
                <div className="blog__item__pic">
                    <img src={blog.image} alt={blog.title}  loading="lazy"/>
                </div>
                <div className="blog__item__text">
                    <h2 className="fs-5 fw-bold">
                        <Link to={blog.slug}>{blog.title}</Link>
                    </h2>
                    <ul>
                        <li>{blog.author}</li>
                        <li>Last updated: {blog.date}</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

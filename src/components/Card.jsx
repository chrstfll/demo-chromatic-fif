import PropTypes from 'prop-types';

export function Card({ title, description, variant = 'default', children, ...rest }) {
  return (
    <div className={`ui-card ui-card-${variant}`} {...rest}>
      <div className="ui-card-body">
        {title && <h3 className="ui-card-title"> JUDUL {title}</h3>}
        {description && <p className="ui-card-description">{description}</p>}
        {children && <div className="ui-card-footer">{children}</div>}
      </div>
    </div>
  );
}

Card.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  variant: PropTypes.oneOf(['default', 'outlined', 'accent']),
  children: PropTypes.node
};
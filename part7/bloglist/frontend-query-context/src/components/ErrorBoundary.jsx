import React from 'react'
export default class ErrorBoundary extends React.Component { state={hasError:false};static getDerivedStateFromError(){return {hasError:true}};render(){return this.state.hasError?<div role="alert"><h2>Something went wrong</h2><p>Please reload the page.</p></div>:this.props.children} }

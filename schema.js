const graphql = require('graphql');
const { GraphQLObjectType, GraphQLString, GraphQLSchema } = graphql;
const Book = require('./models/books');
const _ = require('lodash');


let books = [
    {name: 'Half a Yellow Sun', genre: 'yellow', id: '1'},
    {name: 'Haba! Ojuolape', genre: 'oju', id: "2"},
    {name: 'The Beginning And The End', genre: 'God', id: '3'}
];

let authors = [
    {name: 'Chimamanda Adichie', age: 45, id: '1'},
    {name: 'Oluwafemi Ojo', age: 30, id: '2'},
    {name: 'Tolu Ogunlesi', age: 40, id: '3'}
];
const BookType = new GraphQLObjectType({
    name: 'Book',
    fields : () => ({
        id: {type: GraphQLString},
        name: {type: GraphQLString},
        genre: {type: GraphQLString}
    })
});

const AuthorType = new GraphQLObjectType({
    name: 'Author',
    fields : () => ({
        id: {type: GraphQLString},
        name: {type: GraphQLString},
        age: {type: GraphQLString}
    })
});


const RootQuery = new GraphQLObjectType({
    name: 'RootQueryType',
    fields: { 
        book: {
            type: BookType,
            args: {id: {type: GraphQLString}},
            resolve(parent, args){
                return _.find(books, (book) => book.id === args.id);
            }
        },
        
        authors: {
            type: AuthorType,
            args: {id: {type: GraphQLString}},
            resolve(parent, args){
                return _.find(authors, (author) => author.id === args.id);
            }
        }
    }
});

module.exports = new GraphQLSchema({
    query: RootQuery
});
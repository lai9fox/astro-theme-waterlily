export default function excerpt() {
  console.log('✨ excerpt plugin loaded');
  return function (tree, vFile) {
    console.log('📄 Processing file:', vFile.path);
    console.log('🌲 Tree type:', tree.type);
    console.log('🔢 Children count:', tree.children?.length);
    console.log('📊 Full tree:', JSON.stringify(tree, null, 2));
  };
}

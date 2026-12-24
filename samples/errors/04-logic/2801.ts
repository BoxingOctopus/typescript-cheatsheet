// @title This condition will always return true
// @note A forgotten `await`. A promise object is always truthy.
async function canEdit(): Promise<boolean> {
  return false;
}

if (canEdit()) console.log('Everyone can edit!');
//! 2801
if (await canEdit()) console.log('Allowed');

<?php

namespace App\GraphQL;

use App\Models\Receptek;
use GraphQL\Error\UserError;

class DeleteRecept
{
    public function __invoke(mixed $root, array $args): bool
    {
        if (!Receptek::destroy($args['id'])) {
            throw new UserError('A recept nem található.');
        }

        return true;
    }
}
